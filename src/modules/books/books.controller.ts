import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() dto: Omit<Book, 'id'>): Book {
    return this.booksService.create(dto);
  }
}