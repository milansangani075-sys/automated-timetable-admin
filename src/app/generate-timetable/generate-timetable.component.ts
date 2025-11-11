import { Component, OnInit, AfterViewChecked } from '@angular/core';
import { DataService } from '../serices/data.service';
import interact from 'interactjs';
import { GenerateTimetableService } from '../services/generate-timetable.service';
import { TimetableService } from '../services/timetable.service';
import { VariableService } from '../services/variable.service';


interface SlotAssignment {
  id: number;
  slot_type: 'Lecture' | 'Block' | 'Maintenance' | 'Break' | 'Interval';
  day: string;
  startSlot: number;
  slotSpan: number;
  color: string;
  left: number;
  top: number;
  prevLeft?: number;
  prevTop?: number;
  prevSlotSpan?: number;
  prevStartSlot?: number;
  isOfficial: boolean;
  startTime?: string;
  endTime?: string;
  showMenu?: boolean;
  isProfessorSelected?: boolean;
  slot?: any;
  isProfessorSelectedSlotID?: number;
  assignedSchedule?: any;
}

@Component({
  selector: 'app-generate-timetable',
  templateUrl: './generate-timetable.component.html',
  styleUrls: ['./generate-timetable.component.css']
})
export class GenerateTimetableComponent implements OnInit {

  timeSlots = this._variableService.timeSlots
  days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

  slots: { [day: string]: any[] } = {};
  finalTimeTableData: any = [];
  
  slotAssignments: SlotAssignment[] = [];
  selectedTimeSlot: SlotAssignment[] = [];
  private initializedIds = new Set<number>();

  allTimeSlots: SlotAssignment[] = []; // All slots fetched from API
  slotColors: any = {
    Active: '#4CAF50',
    Block: '#8d8f96',
    Maintenance: '#FF9800',
    Break: '#2196F3',
    Lecture: '#9C27B0',
    Interval: '#00BCD4'
  };
  scheduledSlots: any = [
    // {
    //   course: "Object Oriented Programming",
    //   professor: 1,
    //   room: 2,
    //   slot: 27,
    //   meeting_index: 0,
    //   status: "scheduled"
    // },
    // {
    //   course: "Data Science",
    //   professor: 2,
    //   room: 3,
    //   slot: 27,
    //   meeting_index: 2,
    //   status: "scheduled"
    // },
  ]

  selectedTimeTableSlot: any = null
  timetableStatus = ""

  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;
  
    // Close all dropdowns if click is outside any .slot-assignment
    const clickedInside = target.closest('.slot-assignment');
    if (!clickedInside) {
      this.slotAssignments.forEach(a => a.showMenu = false);
    }
  }

  constructor(
    private _Service: DataService,
    private slotService: TimetableService,
    private timetableService: GenerateTimetableService,
    private _variableService: VariableService
    ) {}


  async ngOnInit() {
    this.allTimeSlots = await this.slotService._getTimeSlots() as SlotAssignment[];
    var finalTimeTableData: any = await this.timetableService._getGenerateTimeTableData() as any[]
    // if (finalTimeTableData && finalTimeTableData.status == "completed" && finalTimeTableData.items.length > 0 ) {
    // }
    this.finalTimeTableData = finalTimeTableData
    this.scheduledSlots = finalTimeTableData.items
    // sample data of finalTimeTableData
    // {
    //   "generation_id": "67f8972c-f939-45ed-9707-edb8d42a4ec2",
    //   "status": "completed",
    //   "timestamp": "2025-10-05T22:24:10.477808Z",
    //   "attempts": 1,
    //   "summary": {
    //       "assigned": 2,
    //       "unassigned": 0
    //   },
    //   "items": [
    //       {
    //           "id": 18,
    //           "meeting_number": 1,
    //           "study_program_id": 3,
    //           "professor_id": 11,
    //           "room_id": 5,
    //           "timeslot_id": 13,
    //           "study_program": {
    //               "id": 3,
    //               "code": "CSE102",
    //               "name": "Introduction to Computer Science-2",
    //               "department_id": 1,
    //               "meeting_index": 1,
    //               "status": true
    //           },
    //           "professor": {
    //               "id": 11,
    //               "name": "wagner",
    //               "email": "wagner@gmail.com",
    //               "department_id": 1,
    //               "status": null
    //           },
    //           "room": {
    //               "id": 5,
    //               "name": "xs",
    //               "code": "xsa",
    //               "capacity": 123,
    //               "building_id": 3,
    //               "status": true
    //           },
    //           "timeslot": {
    //               "id": 13,
    //               "day": "Friday",
    //               "start_time": "11:00:00",
    //               "end_time": "12:00:00",
    //               "is_official": true
    //           }
    //         },
    //         {
    //             "id": 19,
    //             "meeting_number": 1,
    //             "study_program_id": 5,
    //             "professor_id": 11,
    //             "room_id": 5,
    //             "timeslot_id": 24,
    //             "study_program": {
    //                 "id": 5,
    //                 "code": "EC",
    //                 "name": "HIS",
    //                 "department_id": 4,
    //                 "meeting_index": 1,
    //                 "status": true
    //             },
    //             "professor": {
    //                 "id": 11,
    //                 "name": "wagner",
    //                 "email": "wagner@gmail.com",
    //                 "department_id": 1,
    //                 "status": null
    //             },
    //             "room": {
    //                 "id": 5,
    //                 "name": "xs",
    //                 "code": "xsa",
    //                 "capacity": 123,
    //                 "building_id": 3,
    //                 "status": true
    //             },
    //             "timeslot": {
    //                 "id": 24,
    //                 "day": "Friday",
    //                 "start_time": "13:30:00",
    //                 "end_time": "15:00:00",
    //                 "is_official": true
    //             }
    //         }
    //     ],
    //     "conflicts": []
    // }
    console.log('this.scheduledSlots', this.finalTimeTableData)
    
    // this.selectedTimeSlot = await this.timetableService._getSelectedTimeSlots(this.professorData.id) as SlotAssignment[];
    // this.allTimeSlots.forEach(proSlot => {
    //   proSlot.isProfessorSelected = this.selectedTimeSlot.some(s => s["slot"] === proSlot.id);
    // });
    //
    // console.log(this.allTimeSlots, this.selectedTimeSlot);
    // Initialize grid slots
    this.days.forEach((day, rIndex) => {
      this.slots[day] = [];
      for (let c = 0; c < this.timeSlots.length -1 ; c++) {
        const left = c * 52;
        const top = rIndex * 77;
        this.slots[day].push({
          id: `${day}-slot-${c}`,
          left,
          top,
          centerX: left + 52 / 2,
          centerY: top + 77 / 2,
          occupied: false
        });
      }
    });

    // Sample pre-filled assignments
    // this.fillExistingSlots([
    //   { id: 101, type: 'lecture', day: 'monday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 102, type: 'lecture', day: 'monday', startTime: '10:00 AM', endTime: '11:00 AM', isOfficial: true },
    //   { id: 103, type: 'lecture', day: 'monday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 104, type: 'maintenance', day: 'monday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 105, type: 'Break', day: 'monday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    //   { id: 106, type: 'lecture', day: 'tuesday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 107, type: 'lecture', day: 'tuesday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 108, type: 'maintenance', day: 'tuesday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 109, type: 'Break', day: 'tuesday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    //   { id: 110, type: 'block', day: 'wednesday', startTime: '09:00 AM', endTime: '03:30 PM', isOfficial: false },
    //   { id: 111, type: 'lecture', day: 'friday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 52, type: 'lecture', day: 'friday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 113, type: 'maintenance', day: 'friday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 114, type: 'Break', day: 'friday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    // ]);
    this.fillExistingSlots(this.allTimeSlots);

    // this.scheduledSlots = await this.timetableService._getScheduledSlots();
    this.updateTimeTableData()
  }

  ngAfterViewChecked() {
    this.slotAssignments.forEach(a => {
      if (!this.initializedIds.has(a.id)) {
        // this.makeDraggable(a);
        this.initializedIds.add(a.id);
      }
    });
  }

  // ------------------- Slot Creation -------------------
  createSlotAssignment(day: string, slotIndex: number, slot_type: 'Lecture'|'Maintenance'|'Break' | 'Interval'='Lecture'): SlotAssignment | null {
    if (this.isSlotOccupied(day, slotIndex)) { alert('Slot occupied!'); return null; }

    const slotEl = document.getElementById(`${day}-slot-${slotIndex}`);
    if (!slotEl) return null;

    const containerEl = slotEl.closest('.grids-body') as HTMLElement;
    const left = slotEl.offsetLeft;
    const top = slotEl.offsetTop;

    const newAssignment: SlotAssignment = {
      id: Date.now(),
      slot_type,
      day,
      startSlot: slotIndex,
      slotSpan: 1,
      color: this.slotColors[slot_type],
      left,
      top,
      prevLeft: left,
      prevTop: top,
      prevSlotSpan: 1,
      prevStartSlot: slotIndex,
      isOfficial: true,
      startTime: this.timeSlots[slotIndex],
      endTime: this.timeSlots[slotIndex+1],
      showMenu: false
    };

    this.slotAssignments.push(newAssignment);
    this.updateOccupiedSlots();
    return newAssignment; // Can call Insert API with day/startTime/endTime
  }

  fillExistingSlots(slotsFromAPI: any[]) {
    slotsFromAPI.forEach(slot => {
      const startIndex = this.timeSlots.indexOf(slot.startTime);
      const endIndex = this.timeSlots.indexOf(slot.endTime);

      const slotAssignment: SlotAssignment = {
        id: slot.id,
        slot_type: slot.slot_type,
        day: slot.day,
        startSlot: startIndex,
        slotSpan: endIndex - startIndex,
        color: this.slotColors[slot.slot_type],
        left: this.slots[slot.day][startIndex].left,
        top: this.slots[slot.day][startIndex].top,
        prevLeft: this.slots[slot.day][startIndex].left,
        prevTop: this.slots[slot.day][startIndex].top,
        prevSlotSpan: endIndex - startIndex,
        prevStartSlot: startIndex,
        isOfficial: slot.isOfficial,
        startTime: slot.startTime,
        endTime: slot.endTime,
        isProfessorSelected: slot.isProfessorSelected,
      };

      this.slotAssignments.push(slotAssignment);
    });

    this.updateOccupiedSlots();
  }

  changeAssignmentType(assignmentId: number, newType: 'Maintenance'|'Break'|'Lecture'|'Block' | 'Interval') {
    const slot = this.slotAssignments.find(a => a.id === assignmentId);
    if (slot) {
      slot.slot_type = newType;
      slot.color = this.slotColors[newType]; // update color dynamically
      // Here you can also call API to update the type
    }
  }

  toggleDropdown(assignment: SlotAssignment) {
    // Close all other dropdowns first
    this.slotAssignments.forEach(a => {
      if (a.id !== assignment.id) a.showMenu = false;
    });
  
    // Toggle this one
    assignment.showMenu = !assignment.showMenu;
  }
  
  // ------------------- Delete Slot -------------------
  deleteSlot(slotId: number) {
    const index = this.slotAssignments.findIndex(s => s.id === slotId);
    if (index !== -1) {
      const removed = this.slotAssignments.splice(index, 1)[0];
      this.updateOccupiedSlots();
      return removed; // Call Delete API
    }
    return null;
  }

  // ------------------- Toggle Official -------------------
  toggleIsOfficial(slotId: number, event: any) {
    const slot = this.slotAssignments.find(s => s.id === slotId);
    if (slot) slot.isOfficial = event.target.checked; // Call Update API if needed
  }

  // ------------------- Drag & Resize -------------------
  makeDraggable(assignment: SlotAssignment) {
    const container = document.querySelector('.grids-body') as HTMLElement;

    interact(`#assignment-${assignment.id}`)
      .draggable({
        modifiers: [
          interact.modifiers.restrictRect({
            restriction: container,
            endOnly: true
          })
        ],
        listeners: {
          move: event => {
            assignment.left += event.dx;
            assignment.top += event.dy;
            const el = event.target as HTMLElement;
            el.style.transform = 'none';
            el.style.left = assignment.left + 'px';
            el.style.top = assignment.top + 'px';
          },
          end: event => {
            const nearestSlot = this.findNearestEmptySlot(assignment);
            if (nearestSlot && this.isSlotFree(nearestSlot.day, nearestSlot.slotIndex, assignment.slotSpan, assignment.id)) {
              // Snap to nearest slot
              assignment.day = nearestSlot.day;
              assignment.startSlot = nearestSlot.slotIndex;
              assignment.left = nearestSlot.left;
              assignment.top = nearestSlot.top;
              this.updateOccupiedSlots();
            } else {
              // Revert to previous position
              assignment.left = assignment.prevLeft || assignment.left;
              assignment.top = assignment.prevTop || assignment.top;
            }
            const el = event.target as HTMLElement;
            el.style.left = assignment.left + 'px';
            el.style.top = assignment.top + 'px';

            // Save previous for update API
            assignment.prevLeft = assignment.left;
            assignment.prevTop = assignment.top;
            assignment.prevStartSlot = assignment.startSlot;
          }
        }
      })
      .resizable({
        edges: { right: true },
        modifiers: [ interact.modifiers.restrictEdges({ outer: container }) ],
        listeners: {
          move: event => {
            const slotWidth = 52;
            const newSpan = Math.round(event.rect.width / slotWidth);

            if (this.isSlotFree(assignment.day, assignment.startSlot, newSpan, assignment.id)) {
              assignment.slotSpan = newSpan;
              const el = event.target as HTMLElement;
              el.style.width = assignment.slotSpan * slotWidth + 'px';
            }
          },
          end: event => {
            if (!this.isSlotFree(assignment.day, assignment.startSlot, assignment.slotSpan, assignment.id)) {
              assignment.slotSpan = assignment.prevSlotSpan || 1;
              const el = event.target as HTMLElement;
              el.style.width = assignment.slotSpan * 52 + 'px';
            }
            this.updateOccupiedSlots();
            assignment.prevSlotSpan = assignment.slotSpan;
          }
        }
      });
  }

  // ------------------- Helper Functions -------------------
  isSlotOccupied(day: string, slotIndex: number, ignoreId?: number): boolean {
    return this.slotAssignments.some(sa => sa.day === day && sa.id !== ignoreId &&
      slotIndex >= sa.startSlot && slotIndex < sa.startSlot + sa.slotSpan
    );
  }

  isSlotFree(day: string, start: number, span: number, ignoreAssignmentId?: number) {
    return this.slots[day].slice(start, start + span).every((slot: any, i: any) => {
      const occupied = this.slotAssignments.some(a =>
        a.day === day &&
        a.id !== ignoreAssignmentId &&
        start + i >= a.startSlot &&
        start + i < a.startSlot + a.slotSpan
      );
      return !occupied;
    });
  }

  updateOccupiedSlots() {
    this.days.forEach(day => this.slots[day].forEach(s => s.occupied = false));
    this.slotAssignments.forEach(a => {
      for (let i = 0; i < a.slotSpan; i++) {
        this.slots[a.day][a.startSlot + i].occupied = true;
      }
    });
  }

  getSnapTargets() {
    return this.days.flatMap(day =>
      this.slots[day].map(slot => ({ x: slot.left, y: slot.top }))
    );
  }

  findNearestEmptySlot(assignment: SlotAssignment) {
    let minDist = Infinity;
    let nearest: any = null;

    this.days.forEach(day => {
      this.slots[day].forEach((slot: any, idx: any) => {
        if (this.isSlotOccupied(day, idx, assignment.id)) return;
        const dx = assignment.left - slot.left;
        const dy = assignment.top - slot.top;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < minDist) {
          minDist = dist;
          nearest = { day, slotIndex: idx, left: slot.left, top: slot.top };
        }
      });
    });

    return nearest;
  }


  updateTimeTableData() {
    this.slotAssignments = this.slotAssignments.map(assignment => {
      const assignedSchedule = this.getAssignedSchedulesForSlot(assignment.id);
      return {
        ...assignment,
        assignedSchedule // Note: this is now an array
      };
    });
  
    console.log(this.slotAssignments);
  }

  getAssignedSchedulesForSlot(slotId: number): any[] {
    return this.scheduledSlots.filter((schedule: any) =>
      schedule.timeslot_id === slotId
    );
  }

  viewDetailsOfSlot(slot: any) {

    if (!slot || !slot.assignedSchedule || slot.assignedSchedule.length == 0) {
      return
    }

    this.selectedTimeTableSlot = slot
    this._Service._closeModel('showModelTimeSlotDetails')
  }

  generateTimetable() {
    console.log('Generating timetable...');
    this.timetableService._generateTimetable().then((response: any) => {
      console.log('Timetable generated successfully:', response);
      this.finalTimeTableData = response
      
      if (!response) {
        this._Service.ShowAlert("Error", "Error while generating Timetable.", 'ErrorNotify', false)
        this.timetableStatus = ""
      }

      if (response && response.status != "completed") {
        this.timetableStatus = response.status
        this.scheduledSlots = response.items
        this.fillExistingSlots(this.allTimeSlots);
        this.updateTimeTableData()  
        this._Service.ShowAlert("Error", "Unable to generate timetable.", 'ErrorNotify', false)
        
      }
      
      if (response && response.status == "completed" && response.items.length > 0 ) {
        this.timetableStatus = "completed"
        this.scheduledSlots = response.items
        this.fillExistingSlots(this.allTimeSlots);
        this.updateTimeTableData()  
        this._Service.ShowAlert("Success", "Timetable Generated Successfully.", 'SuccessNotify', false)
      }



      // Handle the response as needed
    }).catch(error => {
      console.error('Error generating timetable:', error);
      this._Service.ShowAlert("Error", "Error while generating Timetable.", 'ErrorNotify', false)
      // Handle the error as needed
    });
  }

}
