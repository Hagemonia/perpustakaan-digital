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

interface CreateLoanDto {
  memberId: number;
  bookId: number;
}

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  @Post()
  create(@Body() dto: CreateLoanDto): Loan {
    return this.loansService.create(dto.memberId, dto.bookId);
  }

  @Patch(':id/return')
  returnBook(@Param('id', ParseIntPipe) id: number): Loan {
    return this.loansService.returnBook(id);
  }

  @Get('member/:memberId/active')
  findActiveByMember(
    @Param('memberId', ParseIntPipe) memberId: number,
  ): Loan[] {
    return this.loansService.findActiveByMember(memberId);
  }
}
