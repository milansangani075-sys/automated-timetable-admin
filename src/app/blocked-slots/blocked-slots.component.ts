import { Component, OnInit } from '@angular/core';
import { DataService } from '../serices/data.service';
import { ActivatedRoute } from '@angular/router';
import { TimetableService } from '../services/timetable.service';

@Component({
  selector: 'app-blocked-slots',
  templateUrl: './blocked-slots.component.html',
  styleUrls: ['./blocked-slots.component.css']
})
export class BlockedSlotsComponent implements OnInit {


  isLoad = false
  filterField = "_id"

  timeSlotList = [
    "1",
    "4",
    "7",
  ]

  BlockedSlots: any = [
    { slot: '1', reason: 'Maintenance', is_active: true },
    { slot: '7', reason: 'Holiday', is_active: false },
  ];

  editIndex = -1;

  // New document array
  documents: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _Timetable: TimetableService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })

    this.BlockedSlots = await this._Timetable._getBlockedSlot()
    
    this.isLoad = false
    this._Service.isLoading.next(false)

  }

  ngOnDestroy(): void {
    if (this._Service.confirmResolve) {
      this._Service.confirmResolve(false); // Send result back to caller
      this._Service.confirmResolve = null;  
    }
    this._Service.hideAlert();
  }

  // Edit an existing document
  editSaved(index: number) {
    if (this.editIndex != -1) {
      return false 
    }
    this.editIndex = index;
  }


  // Save edited document
  async saveEdit(row: any) {
    this.isLoad = true
    this._Service.isLoading.next(true)
    var data = {
      _id: row._id,
      "slot": row['slot'],
      "reason": row['reason'],
      "is_active": row['is_active'],
    }

    if(!this.timeSlotList.includes(data['slot'])) {
      this._Service.ShowAlert("Invalid Slot", `Please select valid Slot.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newProf: any = await this._Timetable._editBlockedSlot(data)
    const index = this.BlockedSlots.findIndex((d: any) => d._id === newProf._id);
    if (index !== -1) {
      this.BlockedSlots[index] = newProf;
    }


    this.isLoad = false
    this._Service.isLoading.next(false)
    this.editIndex = -1;
  }

  // Cancel editing
  cancelEdit() {
    this.editIndex = -1;
  }

  // Add new row
  addRow() {
    this.documents.push({ slot: '', reason: '', is_active: false });
  }

  // Delete a row
  deleteRow(index: number) {
    this.documents.splice(index, 1);
  }

  deleteSaved(index: any) {
    console.log(index)
  }

  isValidData(value: any): boolean {
    const finalValue = value?.toString().trim();
  
    if (finalValue.length < 2) {
      return false;
    }
  
    return true;
  }

  async addDocument(index: any) {
    this.isLoad = true
    this._Service.isLoading.next(true)
    var data = {
      "slot": this.documents[index]['slot'],
      "reason": this.documents[index]['reason'],
      "is_active": this.documents[index]['is_active'],
    }

    if(!this.timeSlotList.includes(data['slot'])) {
      this._Service.ShowAlert("Invalid slot", `Please select valid slot.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRecord = await this._Timetable._addBlockedSlot(data)
    this.BlockedSlots.push(newRecord)

    this.deleteRow(index)
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  async deleteRecord(row: any) {
    const confirm = await this._Service.ShowConfirm(
      'Are you sure?',
      `Do you really want to delete blocked slot?`,
      'ConfirmAlert'
    );
      
    if (!confirm) {
      return false
    }

    this.isLoad = true
    this._Service.isLoading.next(true)
    var validData = {
      _id: row._id,
    }

    var responseData: any = await this._Timetable._deleteBlockedSlot(validData)
    this.BlockedSlots = this.BlockedSlots.filter((obj: any ) => obj._id != responseData._id);
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

}
