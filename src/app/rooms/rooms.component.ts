import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../serices/data.service';
import { RoomsService } from '../services/rooms.service';
import { BuildingService } from '../services/building.service';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.css']
})
export class RoomsComponent implements OnInit {
  isLoad = false
  filterField = "_id" 
  roomsList: any = [];
  editIndex = -1;
  documents: any = [];
  buildingsList: any = [];

  constructor(
    private _Service: DataService,
    private ActivatedRoute: ActivatedRoute,
    private _rooms: RoomsService,
    private _building: BuildingService,
  ) { }

  async ngOnInit() {

    this.isLoad = true
    this._Service.isLoading.next(true)

    this.ActivatedRoute.paramMap.subscribe(params => {
      // this.ID = params.get("id")

    })
    
    this.roomsList = await this._rooms._getRooms()
    this.buildingsList = await this._building._getBuildings()
    console.log(this.roomsList)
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

  getFeatureKeys(features: any): string[] {
    if (!features || features.length === 0) {
      return [];
    }
    return Object.keys(features);
  }

  getBuildingName(buildingId: string): string {
    const building = this.buildingsList.find((b: any) => b.id === buildingId);
    return building ? building.name : '';
  }

  // Save edited document
  async saveEdit(row: any) {
    this.isLoad = true
    this._Service.isLoading.next(true)
    console.log('edit data:', row)
    var data = {
        "building": row['building'],
        "code": row['code'],
        "name": row['name'],
        "capacity": row['capacity'],
        "features": row['features'],
        "status": row['status']
    }

    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please select valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }


    console.log('edit data:', row)
    console.log('edit data valid:', data)
    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please enter valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRoom: any = await this._rooms._editRoom(row.id, data)
    const index = this.roomsList.findIndex((d: any) => d._id === newRoom._id);
    if (index !== -1) {
      this.roomsList[index] = newRoom;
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
    this.documents.push({
    "building": "",
    "code": "",
    "name": "",
    "capacity": 0,
    "features": "AC, PROJECTOR, WIFI",
    "status": true
});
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
    const featuresArr = this.documents[index]['features'].split(",").map((s: string) => s.trim()).filter(Boolean);
    const featuresObj = featuresArr.reduce((acc: Record<string, number>, key: string) => {
      acc[key] = 1;
      return acc;
    }, {} as Record<string, number>);

    var data = {
        "building": this.documents[index]['building'],
        "code": this.documents[index]['code'],
        "name": this.documents[index]['name'],
        "capacity": this.documents[index]['capacity'],
        "features": featuresObj,
        "status": this.documents[index]['status']
    }

    if(!data['code']) {
      this._Service.ShowAlert("Invalid code", `Please select valid code.`, 'ErrorNotify', false)
      this.isLoad = false
      this._Service.isLoading.next(false)
      return false
    }

    var newRecord = await this._rooms._addRoom(data)
    this.roomsList.push(newRecord)

    this.deleteRow(index)
    this.isLoad = false
    this._Service.isLoading.next(false)
  }

  featuresObjectToCsv(features: any): string {
    // Implementation for converting features object to CSV string
    if (!features) return '';
    if (typeof features === 'string') return features;
    if (typeof features === 'object') {
      return Object.keys(features).filter(key => features[key]).join(', ');
    }
    return '';
  }

  updateFeaturesFromCsv(index: number, csvString: string): void {
    // Convert CSV string back to features object
    if (!csvString || csvString.trim() === '') {
      this.roomsList[index].features = {};
      return;
    }
    
    const featuresArray = csvString.split(',').map(item => item.trim()).filter(item => item);
    const featuresObject: any = {};
    
    featuresArray.forEach(feature => {
      featuresObject[feature] = true;
    });
    
    this.roomsList[index].features = featuresObject;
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

    var responseData: any = await this._rooms._deleteRoom(validData)
    this.roomsList = this.roomsList.filter((obj: any ) => obj.id != validData.id);
    this.isLoad = false
    this._Service.isLoading.next(false)
    console.log('responseData')
  }

}
