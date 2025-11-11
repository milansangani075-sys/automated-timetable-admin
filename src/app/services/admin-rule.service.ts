import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class AdminRuleService {
  
    constructor(
      private _Service: DataService
  
    ) { }
  
  
    _getAdminRule(condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__get('/admin-rules/', condition).subscribe(
          response => {
            console.log('Get Admin Rule Response:')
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

    _addAdminRule(condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__post('/admin-rules/', condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Admin Rule Added Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }

    _editAdminRule(params: any, condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__patch(`/admin-rules/${params}/`, condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Admin Rule Updated Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }

    _deleteAdminRule(condition:any = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__delete(`/admin-rules/${condition.id}/`, condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Admin Rule Deleted Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }
  
}
