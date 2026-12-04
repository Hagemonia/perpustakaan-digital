import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { LoansService } from './loans.service';
import type { Loan } from './loans.service';

/** Bentuk body request pembuatan peminjaman. */
interface CreateLoanDto {
  memberId: number;
  bookId: number;
}

/**
 * LoansController
 * Menangani HTTP request untuk resource /loans.
 */
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  /** GET /loans : daftar semua peminjaman. */
  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  /** POST /loans : pinjam buku. */
  @Post()
  create(@Body() dto: CreateLoanDto): Loan {
    return this.loansService.create(dto.memberId, dto.bookId);
  }

  /** PATCH /loans/:id/return : kembalikan buku (nilai plus). */
  @Patch(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }

  /** GET /loans/member/:memberId/active : pinjaman aktif per member (nilai plus). */
  @Get('member/:memberId/active')
  findActiveByMember(
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }
}
