import { Injectable } from '@angular/core';
import { DataService } from '../serices/data.service';

@Injectable({
  providedIn: 'root'
})
export class TimetableService {

  constructor(
    private _Service: DataService
  ) { }


  // -------------------------- TimeSlot -------------------------- //
  _getTimeSlots(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/scheduling/timeslots/', condition).subscribe(
        response => {
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _getTimeSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/get/time-slot', condition).subscribe(
        response => {
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _addTimeSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/scheduling/timeslots/', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "TimeSlot Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editTimeSlot(id: number, condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__patch(`/scheduling/timeslots/${id}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "TimeSlot Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteTimeSlot(condition: any = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__delete(`/scheduling/timeslots/${condition.id}/`, condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "TimeSlot Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  // -------------------------- BlockedSlot -------------------------- //
  _getBlockedSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/get/blocked-slot', condition).subscribe(
        response => {
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _addBlockedSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/add/blocked-slot', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Blocked Slot Added Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _editBlockedSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/edit/blocked-slot', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Blocked Slot Updated Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

  _deleteBlockedSlot(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__post('/remove/blocked-slot', condition).subscribe(
        response => {
          this._Service.ShowAlert("Success", "Blocked Slot Deleted Successfully.", 'SuccessNotify', false)
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }
   _getDashboardData(condition = {}) {
    return new Promise((resolve, reject) => {
      this._Service.__get('/dashboard/metrics/', condition).subscribe(
        response => {
          resolve(response);
        },
        error => {
          // console.log(error)
        }
      )
    })
  }

}
