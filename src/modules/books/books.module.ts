import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

/**
 * BooksModule
 * Modul fitur untuk domain Buku.
 * exports: BooksService dibagikan agar LoansModule bisa memakainya (enkapsulasi modul).
 */
@Module({
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService],
})
export class BooksModule {}
