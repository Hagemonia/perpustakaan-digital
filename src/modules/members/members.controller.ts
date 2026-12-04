import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { MembersService } from './members.service';
import type { Member } from './members.service';

/**
 * MembersController
 * Menangani HTTP request untuk resource /members.
 */
@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  /** GET /members : daftar semua anggota. */
  @Get()
  findAll(): Member[] {
    return this.membersService.findAll();
  }

  /** GET /members/:id : detail satu anggota. */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Member {
    return this.membersService.findOne(id);
  }

  /** POST /members : tambah anggota baru. */
  @Post()
  create(@Body() dto: Omit<Member, 'id'>): Member {
    return this.membersService.create(dto);
  }
}
