import { Module } from '@nestjs/common';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';

/**
 * MembersModule
 * Modul fitur untuk domain Anggota.
 * exports: MembersService dibagikan agar LoansModule bisa memakainya.
 */
@Module({
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MembersService],
})
export class MembersModule {}
