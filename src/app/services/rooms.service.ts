import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class RoomsService {

    
  constructor(
    private _Service: DataService

  ) { }


  _getRooms(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/rooms/', condition).subscribe(
        response => {
          console.log('Get Room Response:')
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

  _addRoom(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/rooms/', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Room Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editRoom(params: any, condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__patch(`/rooms/${params}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Room Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteRoom(condition:any = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__delete(`/rooms/${condition.id}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Room Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

}
