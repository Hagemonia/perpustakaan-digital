import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

/** Jenis keanggotaan yang diperbolehkan. */
export type MemberType = 'mahasiswa' | 'dosen' | 'umum';

/** Kontrak data Anggota. */
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: MemberType;
}

/**
 * MembersService
 * Business logic pengelolaan data anggota perpustakaan (in-memory).
 * Di-export oleh MembersModule agar bisa dipakai LoansService.
 */
@Injectable()
export class MembersService {
  // Data awal anggota
  private members: Member[] = [
    { id: 1, name: 'Rina Putri', email: 'rina@example.com', memberType: 'mahasiswa' },
    { id: 2, name: 'Hendra Kusuma', email: 'hendra@example.com', memberType: 'dosen' },
  ];

  /** Mengambil seluruh anggota. */
  findAll(): Member[] {
    return this.members;
  }

  /** Mengambil satu anggota berdasarkan id. Lempar 404 jika tidak ada. */
  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  /** Menambah anggota baru. Validasi: nama, email berformat, dan jenis anggota. */
  create(data: Omit<Member, 'id'>): Member {
    const tipeValid: MemberType[] = ['mahasiswa', 'dosen', 'umum'];
    if (!data.name || !data.email || !data.email.includes('@')) {
      throw new BadRequestException('name dan email (format valid) wajib diisi');
    }
    if (!tipeValid.includes(data.memberType)) {
      throw new BadRequestException(
        'memberType harus: mahasiswa, dosen, atau umum',
      );
    }
    const newMember: Member = { ...data, id: this.members.length + 1 };
    this.members.push(newMember);
    return newMember;
  }
}
