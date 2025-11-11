import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/serices/auth.service';
import { DataService } from 'src/app/serices/data.service';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {


  user : any = null
  isLogin : boolean = false;

  hasError : any = false;
  hasErrorCondition : any = '';
  isLoad : boolean = false;
  user_id : any = null;

  departmentsList: any = [];


  constructor(
    private _Auth : AuthService,
    private _Service : DataService,
    private _professor : ProfessorService

  ) { }

  async ngOnInit(): Promise<void> {
  
    this._Auth.isCheckActiveUser.subscribe(status => this.isLogin = status)
    this.user = this._Auth.getUser()
    // this.departmentsList = await this._professor._getDepartments()
    console.log(this.user)
    if(this.user) {
      this._Auth.isActionActiveUser(true)
    }

  }

logout() {
  this._Auth.logout()
  this._Service.ShowAlert("Success", "Logout Successfully.", 'SuccessNotify', false)
}

async _updateProfile(form : any, updateType = "editName") {

  this.isLoad = true
  this.hasError = false
  this.hasErrorCondition = ''

  if(updateType == "editName" && form.value.name.trim() == "") {
    this.hasError = true
    this.hasErrorCondition = "Name is required"
    return false
  }
  
  if(updateType == "editPassword" && form.value.NewPassword != '' && form.value.currentPassword == '' ) {
    this.hasError = true
    this.hasErrorCondition = "Current password is required to change password"
    return false
  }

  var data = {
    name : form.value.name,
    newPassword : form.value.newPassword,
    oldPassword : form.value.currentPassword,
    department: form.value.department,
    user_id : this.user.user_id
  }
  console.log(form.value, data)
  this._Service.__patch("/user/update/profile/", data).subscribe(
    async response => {

      // this._Auth.setToken(response.token);
      this._Auth.setUser(response);
      // this._Auth.setAuthID(response._id);
      
      this.isLoad = false;
      this.hasError = false;
      this.hasErrorCondition = ""
      this._Service.ShowAlert("Success", "Profile Updated Successfully.", 'SuccessNotify', false)
      
      // this._Router.navigateByUrl('/');

    },
    error => {
      this.isLoad = false;
      this.hasError = error;
      this.hasErrorCondition = error
    }
  )

}





























//   hasError : any = false;
//   termConditionCheck : any = true;
//   hasErrorCondition : any = '';
//   isLoad : boolean = false;
//   isPWDShow: boolean = false
//   courseList = [
//     "Data Science",
//     "Maths",
//     "Evolution",
//   ]

//   user: any = null 

//   constructor(
//     private _Service : DataService,
//     private _Router : Router,
//     private _Auth : AuthService
//   ) { }

//   ngOnInit() {
//     this.user = {
//       id: 1,
//       name: "professor1",
//       email: 'b@gmail.com',
//       course: 'Data Science',
//     }
//   }

//   validateEmail(email: string) {
//     var re = /\S+@\S+\.\S+/;
//     return re.test(email);
//   }

//   _doSignup( form : any ) {

//     this.isLoad = true;
//     this.hasError = false;
//     this.hasErrorCondition = ""

//     if(!form.valid) {
//       this.isLoad = false;
//       this.hasError = true;
//       this.hasErrorCondition = "Please fill all the details properly."
//       // this._Service.__notify('Oops! Please enter valid form fill and try again.','error');
//       return false;
//     }
    
//     if(!this.validateEmail(form.value.email)) {
//       this.isLoad = false;
//       this.hasError = true;
//       this.hasErrorCondition = "Invalid email id!!"
//       // this._Service.ShowAlert('Oops! Please enter valid email.','error');
//       return false;
//     }

//     if(form.value.course == "") {
//       this.isLoad = false;
//       this.hasError = true;
//       this.hasErrorCondition = "Select course!!"
//       // this._Service.ShowAlert('Oops! Please enter valid email.','error');
//       return false;
//     }




//     // console.log(form)
//     var data: any = {
//       id: this.user.id,
//       name : form.value.name,
//       // email : form.value.email,
//       course : form.value.course,
//     }
    
//     if (form.value.password) {
//       data.isPasswordChange = true
//       data.password = form.value.password

//     }


//     this._Service.__post("/add/user", data).subscribe(
//       async (response: any) => {

//         this._Auth.setToken(response.token);
//         this._Auth.setUser(response);
//         this._Auth.setAuthID(response._id);
        
//         this.isLoad = false;
//         this.hasError = false;
//         this.hasErrorCondition = ""

//         this._Router.navigateByUrl('/clients');

//       },
//       (error: any) => {
//         this.isLoad = false;
//         this.hasError = error;
//         this.hasErrorCondition = error
//       }
//     )

//   }

// }

}