import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Iproduct } from 'src/app/core/models/products/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-one',
  templateUrl: './product-one.component.html',
  styleUrls: ['./product-one.component.sass']
})
export class ProductOneComponent implements OnInit {

  prductService : ProductService = new ProductService()
  productForm !: FormGroup 
  constructor() { }

  ngOnInit(): void {
    this.createForm()
    console.log(this.productForm.controls)
  }

  createForm(){
    this.productForm = new FormGroup({
      pName : new FormControl(null, [Validators.required]),
      category : new FormControl(null, [Validators.required]),
      price : new FormControl(null, [Validators.required])
    })
  }

  onAddProduct(){
    let newProduct : Iproduct = {
      ...this.productForm.value,
      id :Date.now(),
      isAvailable : false,
      quantity : 25
     }
      
    this.prductService.addProduct(newProduct)

    console.log(this.prductService.getProducts())

}
}