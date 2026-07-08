import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  @Get()
  getUsers() {
    return 'This action returns all users';
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return {
      data: createUserDto,
      message: 'User created successfully',
    };
  }

  @Put()
  updateUser(@Body() updateUserDto: UpdateUserDto) {
    return {
      data: updateUserDto,
      message: 'User updated successfully',
    };
  }
}
