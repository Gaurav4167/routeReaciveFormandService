import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AdminComponent } from './features/admin/admin.component';
import { AboutComponent } from './features/about/about.component';
import { ProductsComponent } from './features/products/products.component';
import { HomeComponent } from './features/home/home.component';
import { NavComponent } from './features/nav/nav.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterLink, RouterModule } from '@angular/router';
import { ReactiveFormComponent } from './features/reactive-form/reactive-form.component';
import { ReactiveFormsModule } from '@angular/forms';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ProductOneComponent } from './features/productss/product-one/product-one.component';
import { ProductTwoComponent } from './features/productss/product-two/product-two.component';
import { ProductThreeComponent } from './features/productss/product-three/product-three.component'

@NgModule({
  declarations: [
    AppComponent,
    AdminComponent,
    AboutComponent,
    ProductsComponent,
    HomeComponent,
    NavComponent,
    ReactiveFormComponent,
    ProductOneComponent,
    ProductTwoComponent,
    ProductThreeComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterLink,
    RouterModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
