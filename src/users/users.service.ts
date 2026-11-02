import { Injectable, NotFoundException } from '@nestjs/common';
import { userDto } from './create-user.dto';
import { LoggerService } from '../logger/logger.service';

@Injectable()
export class UsersService {
    constructor(private readonly loggerService: LoggerService) {}

    private users: userDto[] = [
        {
            "id": 1,
            "name": "Jatin Chaudhari",
            "email": "jatin@example.com",
            "role": "admin"
        },
        {
            "id": 2,
            "name": "Rahul Sharma",
            "email": "rahul@example.com",
            "role": "user"
        },
        {
            "id": 3,
            "name": "Priya Patel",
            "email": "priya@example.com",
            "role": "user"
        },
        {
            "id": 4,
            "name": "Amit Verma",
            "email": "amit@example.com",
            "role": "admin"
        },
        {
            "id": 5,
            "name": "Sneha Mehta",
            "email": "sneha@example.com",
            "role": "user"
        }
    ];

    create(user: userDto) {
        this.users.push(user);
        this.loggerService.log(`User created: ${JSON.stringify(user)}`);
        return user;
    }

    findAll() {
        return this.users;
    }

    getByRole(role: string) {
        const user = this.users.filter((user) => user.role == role);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        return user;
    }
}
