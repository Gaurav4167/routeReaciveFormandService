import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/core/models/products/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-two',
  templateUrl: './product-two.component.html',
  styleUrls: ['./product-two.component.sass']
})
export class ProductTwoComponent implements OnInit {

  productService : ProductService = new ProductService()


  constructor() { }

  ngOnInit(): void {

    this.productsArr = this.productService.getProducts()
    // console.log(this.productsArr)
  }
  productsArr !: Iproduct[]

  onRemove(id : number){
    this.productService.removeProduct(id)
  }

}
