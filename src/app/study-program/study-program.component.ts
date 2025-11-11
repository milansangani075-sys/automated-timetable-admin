import { Component, OnInit } from '@angular/core';
import { StudyProgramService } from '../services/study-program.service';
import { DataService } from '../serices/data.service';
import { ActivatedRoute } from '@angular/router';
import { DepartmentService } from '../services/department.service';

@Component({
  selector: 'app-study-program',
  templateUrl: './study-program.component.html',
  styleUrls: ['./study-program.component.css']
})
export class StudyProgramComponent implements OnInit {

  isLoad = false
  filterField = "_id" 
  studyPrograms: any = [];
  departmentsList: any = [];
  editIndex = -1;
  documents: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _studyProgram: StudyProgramService,
    private _department: DepartmentService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })

    this.studyPrograms = await this._studyProgram._getStudyPrograms()
    this.departmentsList = await this._department._getDepartments()
    // console.log(this.studyPrograms)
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
      "department": row['department'],
      "code": row['code'],
      "name": row['name'],
      "credits": row['credits'],
      "minimum_class": row['minimum_class'],
      "status": row['status'],
    }

    console.log('edit data:', row)
    console.log('edit data valid:', data)

    if(!data['department']) {
      this._Service.ShowAlert("Invalid department", `Please select valid department.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!this.isValidData(data['name'])) {
      this._Service.ShowAlert("Invalid name", `Please enter valid name.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please enter valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newStudyProgram: any = await this._studyProgram._editStudyProgram(row.id, data)
    const index = this.studyPrograms.findIndex((d: any) => d._id === newStudyProgram._id);
    if (index !== -1) {
      this.studyPrograms[index] = newStudyProgram;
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
    this.documents.push({ department: '', code: '', minimum_class: 1, name: '', credits: 0, status: true });
  }

  // Delete a row
  deleteRow(index: number) {
    this.documents.splice(index, 1);
  }

  deleteSaved(index: any) {
    console.log(index)
  }

  validatecode(code : string) {
    var re = /^[A-Za-z0-9]+$/;
    return re.test(code);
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
      "department": this.documents[index]['department'],
      "code": this.documents[index]['code'],
      "name": this.documents[index]['name'],
      "status": this.documents[index]['status'],
      "credits": this.documents[index]['credits'] || 0,
      "minimum_class": this.documents[index]['minimum_class'] || 1,
    }

    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please enter valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!data['department']) {
      this._Service.ShowAlert("Invalid department", `Please select valid department.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!this.isValidData(data['name'])) {
      this._Service.ShowAlert("Invalid name", `Please enter valid name.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!this.validatecode(data['code'])) {
      this._Service.ShowAlert("Invalid code", `Please enter valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRecord = await this._studyProgram._addStudyProgram(data)
    this.studyPrograms.push(newRecord)

    this.deleteRow(index)
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  async deleteRecord(row: any) {
    const confirm = await this._Service.ShowConfirm(
      'Are you sure?',
      `Do you really want to delete professor?`,
      'ConfirmAlert'
    );
      
    if (!confirm) {
      return false
    }

    this.isLoad = true
    this._Service.isLoading.next(true)
    var validData = {
      id: row.id,
    }

    var responseData: any = await this._studyProgram._deleteStudyProgram(validData)
    this.studyPrograms = this.studyPrograms.filter((obj: any ) => obj.id != validData.id);
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  getDepartmentName(departmentId: string): string {
      const department = this.departmentsList.find((dept: any) => dept.id === departmentId);
      return department ? department.name : departmentId;
  }

}
