import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './books.service';

/**
 * BooksController
 * Menangani HTTP request untuk resource /books.
 * Logika bisnis didelegasikan ke BooksService (di-inject via constructor).
 */
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  /** GET /books : daftar semua buku. */
  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  /** GET /books/:id : detail satu buku. */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  /** POST /books : tambah buku baru. */
  @Post()
  create(@Body() dto: Omit<Book, 'id'>): Book {
    return this.booksService.create(dto);
  }
}
