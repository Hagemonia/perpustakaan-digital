import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

/** Kontrak data Buku. */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

/**
 * BooksService
 * Business logic pengelolaan data buku (disimpan in-memory).
 * Service ini di-export oleh BooksModule agar bisa dipakai LoansService.
 */
@Injectable()
export class BooksService {
  // Data awal buku (pengganti database)
  private books: Book[] = [
    { id: 1, title: 'Pemrograman Web dengan NestJS', author: 'Andi Wijaya', isbn: '978-602-0000-001', stock: 3 },
    { id: 2, title: 'Struktur Data dan Algoritma', author: 'Budi Santoso', isbn: '978-602-0000-002', stock: 2 },
    { id: 3, title: 'Basis Data Relasional', author: 'Citra Lestari', isbn: '978-602-0000-003', stock: 1 },
    { id: 4, title: 'Jaringan Komputer', author: 'Dewi Anggraini', isbn: '978-602-0000-004', stock: 5 },
  ];

  /** Mengambil seluruh daftar buku. */
  findAll(): Book[] {
    return this.books;
  }

  /** Mengambil satu buku berdasarkan id. Lempar 404 jika tidak ada. */
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  /** Menambah buku baru. Validasi: field wajib terisi dan stok >= 0. */
  create(data: Omit<Book, 'id'>): Book {
    if (!data.title || !data.author || !data.isbn) {
      throw new BadRequestException('title, author, dan isbn wajib diisi');
    }
    if (!Number.isInteger(data.stock) || data.stock < 0) {
      throw new BadRequestException('stock harus bilangan bulat >= 0');
    }
    const newBook: Book = { ...data, id: this.books.length + 1 };
    this.books.push(newBook);
    return newBook;
  }

  /** Mengurangi stok 1 (dipanggil LoansService saat buku dipinjam). */
  decreaseStock(id: number): Book {
    const book = this.findOne(id);
    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }
    book.stock -= 1;
    return book;
  }

  /** Menambah stok 1 (dipanggil LoansService saat buku dikembalikan). */
  increaseStock(id: number): Book {
    const book = this.findOne(id);
    book.stock += 1;
    return book;
  }
}
