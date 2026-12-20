import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./features/home/home.component";
import { AboutComponent } from "./features/about/about.component";
import { AdminComponent } from "./features/admin/admin.component";
import { ProductsComponent } from "./features/products/products.component";
import { ReactiveFormComponent } from "./features/reactive-form/reactive-form.component";


const routes : Routes = [
    {
        path : '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path : 'home',
        component : HomeComponent
    },
    {
        path : 'aboutus',
        component : AboutComponent
    },
    {
        path : 'admin',
        component : AdminComponent
    },
    {
        path : 'products',
        component : ProductsComponent
    }
    ,
    {
        path : 'addstudent',
        component : ReactiveFormComponent
    }
]

@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports : [RouterModule]
})
export class AppRoutingModule{

}