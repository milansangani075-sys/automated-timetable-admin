import { AfterViewChecked, Component, OnInit } from '@angular/core';
import interact from 'interactjs';
import { HostListener } from '@angular/core';
import { ProfessorService } from '../services/professor.service';
import { VariableService } from '../services/variable.service';

export interface ApiSlot {
  id: number;
  slot_type: 'Lecture' | 'Break' | 'Maintenance' | 'Block';
  day: string;
  startTime: string; // e.g., "11:00 AM"
  endTime: string;   // e.g., "11:30 AM"
  isOfficial: boolean;
}

export interface ApiProfessorAvailability {
  id: number;           // this becomes ProAvailabilityID
  professor: number;
  slot: ApiSlot;
  available: boolean;
  note: string;
}

interface SlotAssignment {
  id: number;
  slot_type: 'Active' | 'Block' | 'Maintenance' | 'Break' | 'Lecture';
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
  showMenu?: boolean
  // added fields
  proAvailabilityId?: number; // ProavailablityID (camelCase)
  available?: boolean;
  note?: string;
}

@HostListener('document:click', ['$event'])
@Component({
  selector: 'app-professor-availability',
  templateUrl: './professor-availability.component.html',
  styleUrls: ['./professor-availability.component.css']
})

export class ProfessorAvailabilityComponent implements OnInit, AfterViewChecked {
  timeSlots = this._variableService.timeSlots;
  days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  slots: { [day: string]: any[] } = {};
  
  slotAssignments: SlotAssignment[] = [];
  private initializedIds = new Set<number>();
  allProfessors: any = [];
  selectedProfessorId: string = '';

  slotColors: any = {
    Active: '#4CAF50',
    Block: '#8d8f96',
    Maintenance: '#FF9800',
    Break: '#2196F3',
    Lecture: '#9C27B0'
  };

  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;
  
    // Close all dropdowns if click is outside any .slot-assignment
    const clickedInside = target.closest('.slot-assignment');
    if (!clickedInside) {
      this.slotAssignments.forEach(a => a.showMenu = false);
    }
  }

  constructor(
        private _Professor: ProfessorService,
        private _variableService: VariableService
  ) {}

  async ngOnInit() {
    // Initialize grid slots
    this.days.forEach((day, rIndex) => {
      this.slots[day] = [];
      for (let c = 0; c < this.timeSlots.length - 1; c++) {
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

    this.allProfessors = await this._Professor._getProfessor()
    console.log(this.allProfessors)

    // Sample pre-filled assignments
    this.fillExistingSlots([]);
  }

  ngAfterViewChecked() {
    this.slotAssignments.forEach(a => {
      if (!this.initializedIds.has(a.id)) {
        this.makeDraggable(a);
        this.initializedIds.add(a.id);
      }
    });
  }

  async selectedProfessorChanged(profId: number) {
    console.log('Selected Professor ID:', profId);
    // Fetch and load the availability slots for the selected professor
    // For now, just clear existing slots
    this.slotAssignments = [];
    this.updateOccupiedSlots();
    this.initializedIds.clear();
    const selectedTimeSlot: any = await this._Professor._getSelectedTimeSlots(profId);
    // sample data from API
    // [{
    //     "id": 1,
    //     "professor": 4,
    //     "slot": {
    //         "id": 25,
    //         "slot_type": "Lecture",
    //         "day": "Tuesday",
    //         "startTime": "11:00 AM",
    //         "endTime": "11:30 AM",
    //         "isOfficial": true
    //     },
    //     "available": true,
    //     "note": ""
    // }]
    const FinalSelectedTimeSlot = [];
    for (let index = 0; index < selectedTimeSlot.length; index++) {
      const element = selectedTimeSlot[index];
      const slot = element.slot;
      FinalSelectedTimeSlot.push({
        id: slot.id,
        slot_type: slot.slot_type,
        day: slot.day.toLowerCase(),
        startTime: slot.startTime,
        endTime: slot.endTime,
        isOfficial: slot.isOfficial,
        proAvailabilityId: element.id,
        available: element.available,
        note: element.note,
      });

    }
    const slots = selectedTimeSlot.map((s: any) => s.slot);
    console.log('Transformed Slots:', slots);
    this.fillExistingSlots(slots);
    console.log('Fetched Time Slots:', selectedTimeSlot);
    // this.fillExistingSlots(this.selectedTimeSlot);
  }

  // ------------------- Slot Creation -------------------
  createSlotAssignment(day: string, slotIndex: number, slot_type: 'Active'|'Maintenance'|'Break'='Active'): SlotAssignment | null {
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
        endTime: slot.endTime
      };

      this.slotAssignments.push(slotAssignment);
    });

    this.updateOccupiedSlots();
  }

  changeAssignmentType(assignmentId: number, newType: 'Maintenance'|'Break'|'Active'|'Block') {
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
}