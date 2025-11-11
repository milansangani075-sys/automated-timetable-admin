import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

    
  constructor(
    private _Service: DataService

  ) { }


  _getDepartments(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/departments/', condition).subscribe(
        response => {
          console.log('Get Department Response:')
          console.log(response)
          console.log('---------------------')
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _addDepartment(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/departments/', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Department Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editDepartment(params: any, condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__patch(`/departments/${params}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Department Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteDepartment(condition:any = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__delete(`/departments/${condition.id}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Department Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }
    
}
