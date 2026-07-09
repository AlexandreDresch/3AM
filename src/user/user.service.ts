import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  getUsers() {
    return 'This action returns all users';
  }

  getUserById(id: string) {
    return `This action returns user with ID: ${id}`;
  }

  createUser(createUserDto: CreateUserDto) {
    return {
      data: createUserDto,
      message: 'User created successfully',
    };
  }

  updateUser(id: string, updateUserDto: UpdateUserDto) {
    return {
      data: updateUserDto,
      message: `User with ID: ${id} updated successfully`,
    };
  }

  deleteUser(id: string) {
    return `This action deletes user with ID: ${id}`;
  }
}
