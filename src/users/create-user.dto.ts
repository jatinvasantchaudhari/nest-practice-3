import { IsNotEmpty, IsString, IsEmail, IsNumber } from 'class-validator';

export class userDto {
    @IsNumber()
    @IsNotEmpty()
    id: number;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    role: string;
}