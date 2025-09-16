import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(allRecipes: any[], searckey:string): any[] {
    let result:any=[];
    if(!allRecipes || searckey===''){
      return allRecipes;
    }
    else{
      result=allRecipes.filter((item:any)=>{
       return item.name.toLowerCase().includes(searckey.toLocaleLowerCase())
      })
      return result;
    }
  }

}
