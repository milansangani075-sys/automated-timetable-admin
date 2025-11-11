import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class ProfessorService {

  constructor(
    private _Service: DataService

  ) { }


  _getProfessor(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/professors/', condition).subscribe(
        response => {
          console.log('Get Professor Response:')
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

  _getSelectedTimeSlots(professorId: number) {
    return new Promise((resolve, reject) => {
      this._Service.__get(`/scheduling/professor/v2/availabilities/${professorId}/`, {}).subscribe(
        response => {
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _getDepartment(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/departments/', condition).subscribe(
        response => {
          console.log('Get department Response:')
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

  _addProfessor(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/professors/', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Professor Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editProfessor(params: any, condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__patch(`/professors/${params}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Professor Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteProfessor(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/remove/professor', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Professor Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }



}
