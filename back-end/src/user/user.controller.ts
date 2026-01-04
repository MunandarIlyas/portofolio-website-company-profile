import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from './user.service.js';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getAllUsers() {
    return this.userService.getUsers();
  }

  @Post()
  async createUser(@Body() body: { name: string; email: string }) {
    const { name, email } = body;
    return this.userService.createUser(name, email); // ✅ pakai instance userService
  }
}
