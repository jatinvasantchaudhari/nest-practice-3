import { IsNumber } from "class-validator";

export class CreateOrderDto {

    @IsNumber()
    id: number;

    @IsNumber()
    userId: number;

    @IsNumber()
    productId: number;

    @IsNumber()
    quantity: number;

}
