import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-contact',
  imports: [HeaderComponent,FooterComponent,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})

export class ContactComponent {
  testimonyForm:FormGroup;
  constructor(private fb:FormBuilder,private api:ApiService){
    this.testimonyForm=this.fb.group({
     name:['',[Validators.required,Validators.pattern("[a-zA-Z]*")]],
     email:['',[Validators.required,Validators.email]],
     message:['',[Validators.required]]
    })
  }
  
  addTestimony(){
    if(this.testimonyForm.valid){
      const name=this.testimonyForm.value.name;
      const email=this.testimonyForm.value.email;
      const message=this.testimonyForm.value.message;
      console.log(name,email,message);
      const dummy={
        name:name,
        email:email,
        message:message
      }
      this.api.addTestimonyApi(dummy).subscribe((res)=>{
        alert('added successfully')
        this.testimonyForm.reset();
      })
    }else{
      alert('invalid')
    }
  }
 
}
