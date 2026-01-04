import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';
import { UserService } from './user/user.service.js';
import { UserController } from './user/user.controller.js';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [UserService, PrismaService],
})
export class AppModule {}
