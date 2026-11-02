import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {

    private orders: CreateOrderDto[] = [
        {
            id: 1,
            userId: 1,
            productId: 1,
            quantity: 1
        },
        {
            id: 2,
            userId: 2,
            productId: 2,
            quantity: 2
        },
        {
            id: 3,
            userId: 3,
            productId: 3,
            quantity: 3
        }
    ];

    findAll() {
        return this.orders;
    }

    findOne(id: number) {
        return this.orders.find(order => order.id === id);
    }

    create(order: CreateOrderDto) {
        this.orders.push(order);
        return order;
    }

}
