import { Module } from '@nestjs/common';
import { LoansController } from './loans.controller';
import { LoansService } from './loans.service';
import { BooksModule } from '../books/books.module';
import { MembersModule } from '../members/members.module';

/**
 * LoansModule
 * Modul fitur untuk domain Peminjaman.
 * imports: BooksModule dan MembersModule, agar BooksService dan MembersService
 * bisa di-inject ke LoansService (komunikasi antar modul via dependency injection).
 */
@Module({
  imports: [BooksModule, MembersModule],
  controllers: [LoansController],
  providers: [LoansService],
})
export class LoansModule {}
