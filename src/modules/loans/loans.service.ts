import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { BooksService } from '../books/books.service';
import { MembersService } from '../members/members.service';

export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

const MAKS_PINJAM = 3;

@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);

  private loans: Loan[] = [];

  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) {}

  findAll(): Loan[] {
    return this.loans;
  }

  findActiveByMember(memberId: number): Loan[] {
    this.membersService.findOne(memberId);
    return this.loans.filter(
      (l) => l.memberId === memberId && l.returnDate === null,
    );
  }

  create(memberId: number, bookId: number): Loan {
    // Validasi 1: input harus bilangan bulat
    if (!Number.isInteger(memberId) || !Number.isInteger(bookId)) {
      throw new BadRequestException('memberId dan bookId harus bilangan bulat');
    }

    const member = this.membersService.findOne(memberId);
    const book = this.booksService.findOne(bookId);

    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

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