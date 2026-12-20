import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/core/models/products/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-three',
  templateUrl: './product-three.component.html',
  styleUrls: ['./product-three.component.sass']
})
export class ProductThreeComponent implements OnInit {

  productService : ProductService = new ProductService()
  productsArr !: Iproduct[]

  
  constructor() { }

  ngOnInit(): void {
    this.productsArr = this.productService.getProducts()
  }
  
  onRemove(id : number){
    this.productService.removeProduct(id)
  }

}
