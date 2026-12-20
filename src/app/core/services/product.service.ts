import { Injectable } from "@angular/core";
import { Iproduct } from "../models/products/product.model";


@Injectable({
    providedIn : 'root'
})
export class ProductService {

    products : Iproduct[] = [
        {
            id: 1,
            pName: 'Samsung Galaxy S24',
            category: 'Electronics',
            price: 74999,
            isAvailable: true,
            quantity: 10
        },
        {
            id: 2,
            pName: 'Nike Air Max',
            category: 'Footwear',
            price: 5999,
            isAvailable: true,
            quantity: 25
        },
        {
            id: 3,
            pName: 'Dell Inspiron 15',
            category: 'Laptop',
            price: 58999,
            isAvailable: false,
            quantity: 0
        },
        {
            id: 4,
            pName: 'Woodland Backpack',
            category: 'Accessories',
            price: 2499,
            isAvailable: true,
            quantity: 15
        },
        {
            id: 5,
            pName: 'Sony Headphones',
            category: 'Electronics',
            price: 3999,
            isAvailable: true,
            quantity: 20
        },
        {
            id: 6,
            pName: 'Levis Denim Jacket',
            category: 'Clothing',
            price: 3499,
            isAvailable: false,
            quantity: 0
        },
        {
            id: 7,
            pName: 'Canon EOS Camera',
            category: 'Photography',
            price: 45999,
            isAvailable: true,
            quantity: 5
        },
        {
            id: 8,
            pName: 'Apple Watch SE',
            category: 'Smart Watch',
            price: 24999,
            isAvailable: true,
            quantity: 12
        }
    ];
    constructor() {

    }

    getProducts () : Array<Iproduct> {
        return this.products
    }

    addProduct(product : Iproduct){
        this.products.unshift(product)
    }

    removeProduct(id : number){
        let getIndex = this.products.findIndex(p => p.id === id)
        this.products.splice(getIndex, 1)
    }
}