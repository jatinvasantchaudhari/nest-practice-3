import { Controller, Post, Body, Get, Param, NotFoundException, Query } from '@nestjs/common';
import { userDto } from './create-user.dto';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {

    constructor(private userService: UsersService) { }

    @Post()
    create(@Body() user: userDto) {

        return this.userService.create(user);
    }

    @Get()
    findAll(@Query('role') role: string) {
        if (role) {
            return this.userService.getByRole(role);
        }
        return this.userService.findAll();
    }
}
