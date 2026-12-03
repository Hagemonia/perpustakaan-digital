import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BooksModule } from './modules/books/books.module';
import { MembersModule } from './modules/members/members.module';
import { LoansModule } from './modules/loans/loans.module';

@Module({
  imports: [BooksModule, MembersModule, LoansModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
