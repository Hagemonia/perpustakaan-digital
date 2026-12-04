import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { BooksService } from '../books/books.service';
import { MembersService } from '../members/members.service';

/** Kontrak data Peminjaman. returnDate = null berarti buku belum dikembalikan. */
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

/** Batas maksimal buku yang boleh dipinjam bersamaan oleh satu member. */
const MAKS_PINJAM = 3;

/**
 * LoansService
 * Business logic peminjaman. Memakai BooksService dan MembersService
 * yang di-inject lewat constructor (DI lintas modul, tanpa "new").
 */
@Injectable()
export class LoansService {
  // Logger bawaan NestJS untuk mencatat aktivitas peminjaman
  private readonly logger = new Logger(LoansService.name);

  private loans: Loan[] = [];

  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  /** Mengambil seluruh data peminjaman. */
  findAll(): Loan[] {
    return this.loans;
  }

  /** (Nilai plus) Daftar peminjaman aktif milik satu member. */
  findActiveByMember(memberId: number): Loan[] {
    this.membersService.findOne(memberId); // 404 jika member tidak ada
    return this.loans.filter(
      (l) => l.memberId === memberId && l.returnDate === null,
    );
  }

  /** Membuat peminjaman baru setelah semua validasi lolos. */
  create(memberId: number, bookId: number): Loan {
    // Validasi 1: input harus bilangan bulat
    if (!Number.isInteger(memberId) || !Number.isInteger(bookId)) {
      throw new BadRequestException('memberId dan bookId harus bilangan bulat');
    }

    // Validasi 2 & 3: member dan buku harus ada (404 otomatis dari service asal)
    const member = this.membersService.findOne(memberId);
    const book = this.booksService.findOne(bookId);

    // Validasi 4: stok buku harus > 0
    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

    // Validasi 5 (nilai plus): maksimal 3 buku aktif per member
    if (this.findActiveByMember(memberId).length >= MAKS_PINJAM) {
      throw new BadRequestException(
        `Member sudah meminjam ${MAKS_PINJAM} buku (batas maksimal)`,
      );
    }

    this.booksService.decreaseStock(bookId);

    const loan: Loan = {
      id: this.loans.length + 1,
      bookId,
      memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };
    this.loans.push(loan);
    this.logger.log(`${member.name} meminjam "${book.title}" (loan #${loan.id})`);
    return loan;
  }

  /** (Nilai plus) Mengembalikan buku dan menambah stok kembali. */
  returnBook(id: number): Loan {
    const loan = this.loans.find((l) => l.id === id);
    if (!loan) {
      throw new NotFoundException(`Peminjaman dengan id ${id} tidak ditemukan`);
    }
    if (loan.returnDate !== null) {
      throw new BadRequestException('Buku pada peminjaman ini sudah dikembalikan');
    }
    loan.returnDate = new Date().toISOString();
    this.booksService.increaseStock(loan.bookId);
    this.logger.log(`Loan #${loan.id} dikembalikan (buku id ${loan.bookId})`);
    return loan;
  }
}
