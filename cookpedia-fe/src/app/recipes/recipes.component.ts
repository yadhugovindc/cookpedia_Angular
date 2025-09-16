import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { UpperCasePipe } from '@angular/common';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [HeaderComponent,FooterComponent,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {
  allRecipes:any=[];
  allRecipeDummy:any=[];
  cuisineArray:any=[];
  mealsArray:any=[];
  searchKey:string='';
  p:number=1;
  constructor(private api:ApiService,private router:Router){}
  ngOnInit(){
    this.getAllRecipes();
  }
  getAllRecipes(){
    this.api.getAllRecipesApi().subscribe((res:any)=>{
      console.log("All recipes in recipe page");
      console.log(res);
      this.allRecipes=res;
      this.allRecipeDummy=res;
      this.allRecipes.forEach((item:any)=>{
        !this.cuisineArray.includes(item.cuisine)&&
        this.cuisineArray.push(item.cuisine)
      })
      console.log("cuisine type");
      console.log(this.cuisineArray);
      this.allRecipes.forEach((item:any)=>{
        let tempMeal=item.mealType;['Lunch','Dinner']
        if(tempMeal && tempMeal.length>0){
          tempMeal.forEach((meal:any)=>{
            !this.mealsArray.includes(meal)&&
            this.mealsArray.push(meal)
          })
        }
      })
      console.log("meals array");
      console.log(this.mealsArray);
      
      
      
    })
  }
  filterAllRecipes(key:string,value:string){
    this.allRecipes=this.allRecipeDummy.filter((item:any)=>item[key].includes(value))
  }

  viewRecipe(id:any){
    if(sessionStorage.getItem("token")){
      
         this.router.navigateByUrl(`/recipe/${id}/view`)
    }else{
      alert("please login to explore more features")
    }
  }
}
