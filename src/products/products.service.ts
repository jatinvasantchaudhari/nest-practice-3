import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { LoggerService } from '../logger/logger.service';

@Injectable()
export class ProductsService {
    constructor(private readonly loggerService: LoggerService) {}

    private products: CreateProductDto[] = [
        {
            id: 1,
            name: 'Product 1',
            price: 10,
            description: 'Description 1'
        },
        {
            id: 2,
            name: 'Product 2',
            price: 20,
            description: 'Description 2'
        },
        {
            id: 3,
            name: 'Product 3',
            price: 30,
            description: 'Description 3'
        }
    ];

    findAll() {
        return this.products;
    }

    findOne(id: number) {
        return this.products.find(product => product.id === id);
    }

    create(product: CreateProductDto) {
        this.products.push(product);
        this.loggerService.log(`Product created: ${JSON.stringify(product)}`);
        return product;
    }

}
