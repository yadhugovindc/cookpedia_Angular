import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  server_url="http://localhost:3000"
  constructor(private http:HttpClient) { }

  getAllRecipesApi(){
  return this.http.get(`${this.server_url}/all-recipes`);
  }
  addTestimonyApi(reqBody: any){
    return this.http.post(`${this.server_url}/add-testimony`,reqBody)
  }
  registerApi(reqBody:any){
    return this.http.post(`${this.server_url}/register`,reqBody)
  }
  loginApi(reqBody:any){
    return this.http.post(`${this.server_url}/login`,reqBody);
  }
  viewRecipeApi(recipeId:any){
    return this.http.get(`${this.server_url}/recipe/${recipeId}/view`,this.appendToken())
  }
  appendToken(){
    let headers=new HttpHeaders();
    const token=sessionStorage.getItem('token')
    if(token){
      headers=headers.append("Authorization",`Bearer ${token}`);
    }
    return {headers}
  }

  getRelatedApi(type:string){
      return this.http.get(`${this.server_url}/related-recipe?cuisine=${type}`,this.appendToken())
  }

  downloadRecipeApi(recipeId:string,reqBody:any){
   return this.http.post(`${this.server_url}/recipe/${recipeId}/download`,reqBody,this.appendToken())
  }

  saveRecipeApi(recipeId:string,reqBody:any){
    return this.http.post(`${this.server_url}/recipe/${recipeId}/save`,reqBody,this.appendToken())
  }

  getsavedRecipesApi(){
    return this.http.get(`${this.server_url}/get-saved-recipes`,this.appendToken())
  }
  removeSavedRecipeApi(id:String){
    return this.http.delete(`${this.server_url}/recipe/${id}/remove`,this.appendToken())
  }
  editUserApi(reqBody:any){
    return this.http.post(`${this.server_url}/user/edit`,reqBody,this.appendToken())
  }
  
}
