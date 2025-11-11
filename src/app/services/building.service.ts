import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class BuildingService {

  
    constructor(
      private _Service: DataService
  
    ) { }
  
  
    _getBuildings(condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__get('/buildings/', condition).subscribe(
          response => {
            console.log('Get Building Response:')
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
  
    _addBuilding(condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__post('/buildings/', condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Building Added Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }

    _editBuilding(params: any, condition = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__patch(`/buildings/${params}/`, condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Building Updated Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }

    _deleteBuilding(condition:any = {}) {
      return new Promise((resolve, reject) => {
        this._Service.__delete(`/buildings/${condition.id}/`, condition).subscribe(
          response => {
            this._Service.ShowAlert("Success", "Building Deleted Successfully.", 'SuccessNotify', false)
            resolve(response);
          },
          error => {
            // console.log(error)
          }
        )
      })
    }
  
  
}
