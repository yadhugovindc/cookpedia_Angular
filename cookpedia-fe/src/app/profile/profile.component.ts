import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  imports: [HeaderComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

 profileImage='https://cdn-icons-png.flaticon.com/128/9581/9581121.png'
 constructor(private api:ApiService){}
 ngOnInit(){
  const user=JSON.parse(sessionStorage.getItem('user') || "")
  if(user.profilePic){
    this.profileImage=user.profilePic;
  }
 }
 getFile(event:any){
  let uploadedFile=event.target.files[0]
  let fr=new FileReader();
  fr.readAsDataURL(uploadedFile);
  fr.onload=(event:any)=>{
    this.profileImage=event.target.result;
  }
 }

 uploadProfilePic(){
   this.api.editUserApi({profilePic:this.profileImage}).subscribe((res:any)=>{
    sessionStorage.setItem("user",JSON.stringify(res));
    this.profileImage=res.profilePic;
    alert("profilep ic updates duccessfully")
   })
 }
}
