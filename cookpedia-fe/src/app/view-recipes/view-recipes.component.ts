import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-view-recipes',
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './view-recipes.component.html',
  styleUrl: './view-recipes.component.css'
})
export class ViewRecipesComponent {
  recipe_id:string='';
  recipe:any
  allRelatedRecipes:any
  constructor(private route:ActivatedRoute,private api:ApiService){}
  ngOnInit(){
    this.route.params.subscribe((res:any)=>{
      console.log('view recipes',res);
      this.recipe_id=res.id;
      this.getRecipeDetails(this.recipe_id);
    })
  }
  getRecipeDetails(id:any){
    this.api.viewRecipeApi(id).subscribe((res:any)=>{
      console.log("recipe details",res); 
      this.recipe=res;
      this.getAllRelatedRecipes(res.cuisine)
    })
  }
getAllRelatedRecipes(cuisine:string){
  this.api.getRelatedApi(cuisine).subscribe((res:any)=>{
    this.allRelatedRecipes=res;
    console.log('related recipes',this.allRelatedRecipes);
    
  })
}

  generatePdf(){
    //heading
    const pdf=new jsPDF();
    pdf.setFontSize(16)
    pdf.setTextColor('red')
    pdf.text(this.recipe.name,10,18)
    //cuisine
    pdf.setFontSize(12)
    pdf.setTextColor('black');
    pdf.text(`Cuisine:${this.recipe.cuisine}`,10,10)
    //servings
    pdf.text(`Servings:${this.recipe.servings}`,10,25)
    pdf.text(`Mode of Cooking : ${this.recipe.difficulty}`, 10, 30)
    pdf.text(`Total Preparation Time : ${this.recipe.prepTimeMinutes} Minutes`, 10, 35)
    pdf.text(`Total Cooking Time : ${this.recipe.cookTimeMinutes} Minutes`, 10, 40)
    pdf.text(`Total Calorie Per Servings : ${this.recipe.caloriesPerServing}`, 10, 45)
     //table
     let head=[['Ingredients Needed','Cooking Instructions']];
     let body=[];
     body.push([this.recipe.ingredients,this.recipe.instructions])

     autoTable(pdf,{
      head,
      body,
      startY:50,
     })
     pdf.output('dataurlnewwindow');
     pdf.save('download_recipe.pdf');

  }

  downloadRecipe(){
    //add to db
    this.api.downloadRecipeApi(this.recipe_id,this.recipe).subscribe((res:any)=>{
    console.log(res);
    
    //genrate pdf
      this.generatePdf()
    })
    
  }

  savedRecipe(){
    this.api.saveRecipeApi(this.recipe_id,this.recipe).subscribe({
      next:(res:any)=>{
        alert(`${this.recipe.name} add to ypur collection`)
      },
      error:(reason:any)=>{
        alert(reason.error)
      }
    })
  }
  

}

//  const pdf = new jsPDF()
//     // heading
//     pdf.setFontSize(16);
//     pdf.setTextColor('red')
//     pdf.text(this.recipe.name, 10, 10)
//     // cuisine
//     pdf.setFontSize(12)
//     pdf.setTextColor('black')
//     pdf.text(`Cuisine: ${this.recipe.cuisine}`, 10, 20)
//     // servings
//     pdf.text(`Servings: ${this.recipe.servings}`, 10, 25)
//     pdf.text(`Mode of Cooking : ${this.recipe.difficulty}`, 10, 30)
//     pdf.text(`Total Preparation Time : ${this.recipe.prepTimeMinutes} Minutes`, 10, 35)
//     pdf.text(`Total Cooking Time : ${this.recipe.cookTimeMinutes} Minutes`, 10, 40)
//     pdf.text(`Total Calorie Per Servings : ${this.recipe.caloriesPerServing}`, 10, 45)