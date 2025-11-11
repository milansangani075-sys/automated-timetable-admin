import { Component, OnDestroy, OnInit } from '@angular/core';
import { DataService } from '../serices/data.service';
import { ActivatedRoute } from '@angular/router';
import { ProfessorService } from '../services/professor.service';
import { StudyProgramService } from '../services/study-program.service';

@Component({
  selector: 'app-professors',
  templateUrl: './professors.component.html',
  styleUrls: ['./professors.component.css']
})
export class ProfessorsComponent implements OnInit, OnDestroy {
  
  isLoad = false
  filterField = "_id"

  // departmentList = [
  //   "Science",
  //   "Mathematics",
  //   "Accounting",
  //   "Technology",
  //   "Research",
  // ]
  
  departmentList: any = [];
  studyPrograms: any = [];

  savedProfessor: any = [];


  editIndex = -1;

  // New document array
  documents: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _Professor: ProfessorService,
    private _studyProgram: StudyProgramService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })

    this.savedProfessor = await this._Professor._getProfessor()
    this.departmentList = await this._Professor._getDepartment()
    this.studyPrograms = await this._studyProgram._getStudyPrograms()
    console.log(this.savedProfessor)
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
    console.log('edit data:', row)
    var data = {
      _id: row.id,
      "department": row['department'],
      "study_programs": [Number(row['course'])],
      "name": row['name'],
      "email": row['email'],
      "is_active": row['is_active'],
    }

    if(!data['department']) {
      this._Service.ShowAlert("Invalid department Type", `Please select valid department type.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!data['study_programs']) {
      this._Service.ShowAlert("Invalid Study Program Type", `Please select valid Study Program type.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newProf: any = await this._Professor._editProfessor(row.id, data)
    const index = this.savedProfessor.findIndex((d: any) => d._id === newProf._id);
    if (index !== -1) {
      this.savedProfessor[index] = newProf;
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
    this.documents.push({ department: '', course: '', name: '', email: '', is_active: false });
  }

  // Delete a row
  deleteRow(index: number) {
    this.documents.splice(index, 1);
  }

  deleteSaved(index: any) {
    console.log(index)
  }

  validateEmail(email : string) {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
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
      "study_programs": [this.documents[index]['course']],
      "name": this.documents[index]['name'],
      "email": this.documents[index]['email'],
      "password": this.documents[index]['password'],
      "is_active": this.documents[index]['is_active'],
    }

    if(!data['department']) {
      this._Service.ShowAlert("Invalid department Type", `Please select valid department type.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    if(!data['study_programs']) {
      this._Service.ShowAlert("Invalid Study Program Type", `Please select valid Study Program type.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRecord = await this._Professor._addProfessor(data)
    this.savedProfessor.push(newRecord)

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
      _id: row._id,
    }

    var responseData: any = await this._Professor._deleteProfessor(validData)
    this.savedProfessor = this.savedProfessor.filter((obj: any ) => obj._id != responseData._id);
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  getDepartmentName(departmentId: string): string | null {
    // console.log(departmentId);
      const department = this.departmentList.find((dept: any) => dept.id === departmentId);
      return department ? department.name : null;
  }

  getCourseName(courseIds: string[]): string[] {
    // console.log(courseIds);
    if (!courseIds || !Array.isArray(courseIds)) {
      return [];
    }
    
    return courseIds.map(courseId => {
      const course = this.studyPrograms.find((prog: any) => prog.id === courseId);
      return course ? course.name : '';
    }).filter(name => name !== '');
  }
}
