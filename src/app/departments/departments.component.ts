import { Component, OnInit } from '@angular/core';
import { DataService } from '../serices/data.service';
import { DepartmentService } from '../services/department.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent implements OnInit {
  isLoad = false
  filterField = "_id" 
  departmentsList: any = [];
  editIndex = -1;
  documents: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _department: DepartmentService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })

    this.departmentsList = await this._department._getDepartments()
    console.log(this.departmentsList)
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
      "name": row['name'],
      "code": row['code'],
      "status": row['status'],
    }

    console.log('edit data:', row)
    console.log('edit data valid:', data)
    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please enter valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newDepartment: any = await this._department._editDepartment(row.id, data)
    const index = this.departmentsList.findIndex((d: any) => d._id === newDepartment._id);
    if (index !== -1) {
      this.departmentsList[index] = newDepartment;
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
    this.documents.push({ code: '', name: '', status: true });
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
      "code": this.documents[index]['code'],
      "name": this.documents[index]['name'],
      "status": this.documents[index]['status'],
    }

    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please select valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRecord = await this._department._addDepartment(data)
    this.departmentsList.push(newRecord)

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

    var responseData: any = await this._department._deleteDepartment(validData)
    this.departmentsList = this.departmentsList.filter((obj: any ) => obj.id != validData.id);
    this.isLoad = false
    this._Service.isLoading.next(false)
    console.log('responseData')
  }
}
