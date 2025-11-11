import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class StudyProgramService {

    
  constructor(
    private _Service: DataService

  ) { }


  _getStudyPrograms(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/study-programs/', condition).subscribe(
        response => {
          console.log('Get Study Programs Response:')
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

  _addStudyProgram(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/study-programs/', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Study Program Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editStudyProgram(params: any, condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__patch(`/study-programs/${params}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Study Program Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteStudyProgram(condition:any = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__delete(`/study-programs/${condition.id}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Study Program Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

}
