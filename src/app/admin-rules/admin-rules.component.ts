import { AfterViewChecked, Component, OnInit } from '@angular/core';
import { HostListener } from '@angular/core';
import { DataService } from '../serices/data.service';
import { ActivatedRoute } from '@angular/router';
import { AdminRuleService } from '../services/admin-rule.service';
import { TimetableService } from '../services/timetable.service';
import { RoomsService } from '../services/rooms.service';

type RuleType = {
  value: string;
  label: string;
};

@HostListener('document:click', ['$event'])

@Component({
  selector: 'app-admin-rules',
  templateUrl: './admin-rules.component.html',
  styleUrls: ['./admin-rules.component.css']
})
export class AdminRulesComponent implements OnInit {
  
  isLoad = false
  filterField = "_id"

  dayList = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]
  ruleTypeChoices: RuleType[] = [
    { value: 'MaxCapacity',         label: 'Max Capacity' },
    { value: 'NoOverlap',           label: 'No Overlap' },
    { value: 'ReservedForEvent',    label: 'Reserved For Event' },
    { value: 'MaintenanceScheduled',label: 'Maintenance Scheduled' },
    { value: 'EquipmentRequired',   label: 'Equipment Required' },
    { value: 'SlotBlocked',         label: 'Slot Blocked' },
    { value: 'InstructorPreference',label: 'Instructor Preference' },
    { value: 'MorningOnly',         label: 'Morning Only' },
    { value: 'EveningOnly',         label: 'Evening Only' },
    { value: 'LabEquipment',        label: 'Lab Equipment' },
    { value: 'ExamOnly',            label: 'Exam Only' },
  ];

  adminRuleList: any = [];
  slotsList: any = [];
  roomsList: any = [];
  filterDisplaySlots: any = [];

  editIndex = -1;

  // New document array
  documents: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _adminRule: AdminRuleService,
    private timetableService: TimetableService,
    private _rooms: RoomsService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })

    this.adminRuleList = await this._adminRule._getAdminRule()
    this.slotsList = await this.timetableService._getTimeSlots();
    this.roomsList = await this._rooms._getRooms();
    console.log(this.adminRuleList);
    console.log(this.slotsList);
    console.log(this.roomsList);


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
      "day": this.adminRuleList[this.editIndex]['day'],
      "room": this.adminRuleList[this.editIndex]['room']?._id || this.adminRuleList[this.editIndex]['room'],
      "slot": this.adminRuleList[this.editIndex]['slot']?._id || this.adminRuleList[this.editIndex]['slot'],
      "rule_type": this.adminRuleList[this.editIndex]['rule_type'],
      "parameter": this.adminRuleList[this.editIndex]['parameter'],
      "status": this.adminRuleList[this.editIndex]['status'],
    }

    // Validation for all fields

    if (!data.room || data.room.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Room field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.slot || data.slot.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Slot field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.rule_type || data.rule_type.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Rule type field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.parameter || data.parameter.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Parameter field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (data.status === null || data.status === undefined) {
      this._Service.ShowAlert("Validation Error", "Status field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }
    console.log('edit data:', row)
    console.log('edit data valid:', data)

    var newProf: any = await this._adminRule._editAdminRule(row.id, data)
    const index = this.adminRuleList.findIndex((d: any) => d.id === newProf.id);
    if (index !== -1) {
      this.adminRuleList[index] = newProf;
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
    this.documents.push({ day: '', room: '', slot: '', rule_type: '', parameter : '', status: true });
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

  onDayChange(selectedDay: any, index: number) {
    console.log('Selected:', selectedDay, 'at row:', index);
    this.filterDisplaySlots = this.slotsList.filter((slot: any) => slot.day === selectedDay);
    // Optionally reset the selected slot if it doesn't match the new day
    if (this.documents[index].slot && !this.filterDisplaySlots.some((slot: any) => slot._id === this.documents[index].slot)) {
      this.documents[index].slot = '';
    }
  }

  async addDocument(index: any) {
    this.isLoad = true
    this._Service.isLoading.next(true)
    var data = {
      "room": this.documents[index]['room'],
      "slot": this.documents[index]['slot'],
      "rule_type": this.documents[index]['rule_type'],
      "parameter": this.documents[index]['parameter'],
      "status": this.documents[index]['status'],
    }

    // Validation for all fields
    if (!data.room || data.room.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Room field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.slot || data.slot.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Slot field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.rule_type || data.rule_type.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Rule type field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (!data.parameter || data.parameter.toString().trim() === '') {
      this._Service.ShowAlert("Validation Error", "Parameter field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }

    if (data.status === null || data.status === undefined) {
      this._Service.ShowAlert("Validation Error", "Status field is required", 'ErrorNotify', false);
      this.isLoad = false;
      this._Service.isLoading.next(false);
      return false;
    }
    var newRecord = await this._adminRule._addAdminRule(data)
    this.adminRuleList.push(newRecord)

    this.deleteRow(index)
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  async deleteRecord(row: any) {
    const confirm = await this._Service.ShowConfirm(
      'Are you sure?',
      `Do you really want to delete time slot?`,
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

    var responseData: any = await this._adminRule._deleteAdminRule(validData)
    this.adminRuleList = this.adminRuleList.filter((obj: any ) => obj._id != responseData._id);
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

}