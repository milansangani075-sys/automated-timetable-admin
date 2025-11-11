import { AfterViewChecked, Component, OnInit } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import interact from 'interactjs';
import { DataService } from '../serices/data.service';
import { VariableService } from '../services/variable.service';

interface SlotAssignment {
  id: number;
  slot_type: 'Lecture' | 'Active' | 'Block' | 'Maintenance' | 'Break' | 'Interval';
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

}
@Component({
  selector: 'app-time-slots',
  templateUrl: './time-slots.component.html',
  styleUrls: ['./time-slots.component.css']
})
export class TimeSlotsComponent implements OnInit, AfterViewChecked {
  // timeSlots = ['09:00 AM','09:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM','01:00 PM','01:30 PM','02:00 PM','02:30 PM', "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM"];
  // timeSlots = ['08:15', '09:45', '10:00', '11:30', '11:45', '13:15', '14:15', '15:45', '16:00', '17:30', '17:45', '19:15', '20:00', '21:30']

  timeSlots = this._var.timeSlots;
  days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  slots: { [day: string]: any[] } = {};
  allTimeSlots: SlotAssignment[] = [];
  slotAssignments: SlotAssignment[] = [];
  private initializedIds = new Set<number>();

  slotColors: any = {
    Active: '#4CAF50',
    Block: '#8d8f96',
    Maintenance: '#FF9800',
    Break: '#2196F3',
    Lecture: '#9C27B0',
    Interval: '#00BCD4'
  };

  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;
  
    // Close all dropdowns if click is outside any .slot-assignment
    const clickedInside = target.closest('.slot-assignment');
    if (!clickedInside) {
      this.slotAssignments.forEach(a => a.showMenu = false);
    }
  }

  constructor(private timetableService: TimetableService, private _var: VariableService) {
  }
  
  async ngOnInit() {
    this.allTimeSlots = await this.timetableService._getTimeSlots() as SlotAssignment[];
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
    console.log(this.allTimeSlots)

    // Sample pre-filled assignments
    // this.fillExistingSlots([
    //   { id: 101, slot_type: 'Active', day: 'Monday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 102, slot_type: 'Active', day: 'Monday', startTime: '10:00 AM', endTime: '11:00 AM', isOfficial: true },
    //   { id: 103, slot_type: 'Active', day: 'Monday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 104, slot_type: 'Maintenance', day: 'Monday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 105, slot_type: 'Break', day: 'Monday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    //   { id: 106, slot_type: 'Active', day: 'Tuesday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 107, slot_type: 'Active', day: 'Tuesday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 108, slot_type: 'Maintenance', day: 'Tuesday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 109, slot_type: 'Break', day: 'Tuesday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    //   { id: 110, slot_type: 'Block', day: 'Wednesday', startTime: '09:00 AM', endTime: '03:30 PM', isOfficial: false },
    //   { id: 111, slot_type: 'Active', day: 'Friday', startTime: '09:00 AM', endTime: '10:00 AM', isOfficial: true },
    //   { id: 112, slot_type: 'Active', day: 'Friday', startTime: '11:00 AM', endTime: '11:30 AM', isOfficial: false },
    //   { id: 113, slot_type: 'Maintenance', day: 'Friday', startTime: '11:30 AM', endTime: '12:00 PM', isOfficial: true },
    //   { id: 114, slot_type: 'Break', day: 'Friday', startTime: '01:00 PM', endTime: '01:30 PM', isOfficial: true },
    // ]);
    setTimeout(() => {
      this.fillExistingSlots(this.allTimeSlots);
    }, 500);
  }

  ngAfterViewChecked() {
    this.slotAssignments.forEach(a => {
      if (!this.initializedIds.has(a.id)) {
        this.makeDraggable(a);
        this.initializedIds.add(a.id);
      }
    });
  }

  // ------------------- Slot Creation -------------------
  async createSlotAssignment(day: string, slotIndex: number, slot_type: 'Lecture' | 'Active' | 'Maintenance' | 'Break' | 'Interval' = 'Lecture'): Promise<SlotAssignment | null> {
    if (this.isSlotOccupied(day, slotIndex)) { alert('Slot occupied!'); return null; }

    const slotEl = document.getElementById(`${day}-slot-${slotIndex}`);
    if (!slotEl) return null;

    const containerEl = slotEl.closest('.grids-body') as HTMLElement;
    const left = slotEl.offsetLeft - 2 ;
    const top = slotEl.offsetTop;
    console.log(slotEl)
    console.log(left)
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
    console.log('Created new slot assignment:', newAssignment);
    const response = await this.createSlotOnBackend(newAssignment);
    return response;
  }

  async createSlotOnBackend(slot: SlotAssignment) {
    this.closeAllDropdown()
    // Call your backend API to create the slot
    const data = {
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime,
      slot_type: slot.slot_type,
      isOfficial: slot.isOfficial
    };
    const response: any = await this.timetableService._addTimeSlot(data);
    slot.id = response["id"];
    console.log('Slot created on backend:', response);
    return response;
  }

  fillExistingSlots(slotsFromAPI: any[]) {
    console.log('Filling existing slots:', slotsFromAPI);
    this.closeAllDropdown()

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

  changeAssignmentType(assignmentId: number, newType: 'Lecture'|'Maintenance'|'Break'|'Active'|'Block'|'Interval') {
    const slot = this.slotAssignments.find(a => a.id === assignmentId);
    if (slot) {
      slot.slot_type = newType;
      slot.color = this.slotColors[newType]; // update color dynamically
      // Here you can also call API to update the type
      this.updateSlotOnBackend(slot);
      console.log('Assignment type changed:', slot);
      this.closeAllDropdown()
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

  closeAllDropdown() {
    // Close all other dropdowns first
    this.slotAssignments.forEach(a => {
      a.showMenu = false;
    });
  
  }
  
  // ------------------- Delete Slot -------------------
  deleteSlot(slotId: number) {
    this.closeAllDropdown()

    const index = this.slotAssignments.findIndex(s => s.id === slotId);
    if (index !== -1) {
      const removed = this.slotAssignments.splice(index, 1)[0];
      this.updateOccupiedSlots();
      this.deleteSlotOnBackend(removed.id);
      console.log('Deleted slot:', removed);
      return removed; // Call Delete API
    }
    return null;
  }

  async deleteSlotOnBackend(slotId: number) {
    this.closeAllDropdown()

    const response = await this.timetableService._deleteTimeSlot({ id: slotId });
    console.log('Slot deleted on backend:', response);
  }
  // ------------------- Toggle Official -------------------
  toggleIsOfficial(slotId: number, event: any) {

    const slot = this.slotAssignments.find(s => s.id === slotId);
    if (slot) slot.isOfficial = event.target.checked; // Call Update API if needed
    console.log('Official status changed:', slot);
    this.closeAllDropdown()

  }

  // ------------------- Drag & Resize -------------------
  makeDraggable(assignment: SlotAssignment) {
    const container = document.querySelector('.grids-body') as HTMLElement;

    interact(`#timeSlots_assignment-${assignment.id}`)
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
              // Update startTime and endTime based on new position
              assignment.startTime = this.timeSlots[assignment.startSlot];
              assignment.endTime = this.timeSlots[assignment.startSlot + assignment.slotSpan];
              // console.log(assignment.startSlot + assignment.slotSpan, this.timeSlots[assignment.startSlot + assignment.slotSpan])
              this.updateOccupiedSlots();
            } else {
              // Revert to previous position
              assignment.left = assignment.prevLeft || assignment.left;
              assignment.top = assignment.prevTop || assignment.top;
              assignment.day = nearestSlot?.day || assignment.day;
              assignment.startSlot = assignment.prevStartSlot || assignment.startSlot;
            }
            const el = event.target as HTMLElement;
            el.style.left = assignment.left + 'px';
            el.style.top = assignment.top + 'px';

            // Save previous for update API
            assignment.prevLeft = assignment.left;
            assignment.prevTop = assignment.top;
            assignment.prevStartSlot = assignment.startSlot;
            console.log('Final position:', assignment);
            this.updateSlotOnBackend(assignment)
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
            console.log('Resizing:', assignment);
          },
          end: event => {
            if (!this.isSlotFree(assignment.day, assignment.startSlot, assignment.slotSpan, assignment.id)) {
              assignment.slotSpan = assignment.prevSlotSpan || 1;
              const el = event.target as HTMLElement;
              el.style.width = assignment.slotSpan * 52 + 'px';
            }
            this.updateOccupiedSlots();
            assignment.prevSlotSpan = assignment.slotSpan;
            console.log('Final size:', assignment);
            this.updateSlotOnBackend(assignment)
          }
        }
      });
  }

  async updateSlotOnBackend(slot: SlotAssignment) {
    // Call your backend API to update the slot
    this.closeAllDropdown()

    const data = {
      day: slot.day,
      startTime: this.timeSlots[slot.startSlot],
      endTime: this.timeSlots[slot.startSlot + slot.slotSpan],
      slot_type: slot.slot_type,
      isOfficial: slot.isOfficial
    };
    const response = await this.timetableService._editTimeSlot(slot.id, data);
    console.log('Slot updated on backend:', response);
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
