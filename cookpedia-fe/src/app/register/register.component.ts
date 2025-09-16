import { Component } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-register',
  imports: [FooterComponent,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm:FormGroup
  constructor(private fb:FormBuilder,private api:ApiService){
    this.registerForm=this.fb.group({
      username:['',[Validators.required,Validators.pattern("^[a-zA-Z ]{3,30}$")]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required]]
    })
  }
   userRegister(){
    if(this.registerForm.valid){
      const username=this.registerForm.value.username;
      const email=this.registerForm.value.email;
      const password=this.registerForm.value.password;
      console.log(username,email,password);
      this.api.registerApi({username,email,password}).subscribe({
        next:(res:any)=>{
          alert(`${username} registered successfully`)
        },
        error:(reason:any)=>{
          alert(reason.error)
        }

      })
    }
  }

}
