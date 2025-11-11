import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TemplateComponent } from './template/template/template.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './user/login/login.component';
import { RegisterComponent } from './user/register/register.component';
import { ProfessorsComponent } from './professors/professors.component';
import { ProfessorAvailabilityComponent } from './professor-availability/professor-availability.component';
import { BlockedSlotsComponent } from './blocked-slots/blocked-slots.component';
import { TimeSlotsComponent } from './time-slots/time-slots.component';
import { AdminRulesComponent } from './admin-rules/admin-rules.component';
import { BuildingsComponent } from './buildings/buildings.component';
import { DepartmentsComponent } from './departments/departments.component';
import { RoomsComponent } from './rooms/rooms.component';
import { StudyProgramComponent } from './study-program/study-program.component';
import { GenerateTimetableComponent } from './generate-timetable/generate-timetable.component';
import { AuthGuard } from './guards/auth.guard';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ProfileComponent } from './user/profile/profile.component';

const routes: Routes = [
  {
    path : '',
    component: TemplateComponent,
    canActivate : [AuthGuard],
    children: [
      {
        path: '',
        component: DashboardComponent,
        title: 'dashboard',
        canActivate : [AuthGuard]
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'dashboard',
        canActivate : [AuthGuard]
      },
      {
        path: 'rules-policy',
        component: AdminRulesComponent,
        title: 'Rules & Policy',
        canActivate : [AuthGuard]
      },
      {
        path: 'buildings',
        component: BuildingsComponent,
        title: 'Buildings',
        canActivate : [AuthGuard]
      },
      {
        path: 'buildings/departments',
        component: DepartmentsComponent,
        title: 'Departments',
        canActivate : [AuthGuard]
      },
      {
        path: 'buildings/rooms',
        component: RoomsComponent,
        title: 'Rooms',
        canActivate : [AuthGuard]
      },
      {
        path: 'study-programs',
        component: StudyProgramComponent,
        title: 'Study Programs',
        canActivate : [AuthGuard]
      },
      {
        path: 'timetable/time-slots',
        component: TimeSlotsComponent,
        title: 'time slots',
        canActivate : [AuthGuard]
      },
      {
        path: 'generate-timetable',
        component: GenerateTimetableComponent,
        title: 'timetable',
        canActivate : [AuthGuard]
      },
      {
        path: 'timetable/blocked-slots',
        component: BlockedSlotsComponent,
        title: 'blocked-slots',
        canActivate : [AuthGuard]
      },
      {
        path: 'professors',
        component: ProfessorsComponent,
        title: 'professors',
        canActivate : [AuthGuard]
      },
      {
        path: 'professors/details',
        component: ProfessorsComponent,
        title: 'professors details',
        canActivate : [AuthGuard]
      },
      {
        path: 'professors/availability',
        component: ProfessorAvailabilityComponent,
        title: 'professors availability',
        canActivate : [AuthGuard]
      },
      {
        path: 'profile',
        component: ProfileComponent,
        title: 'Profile',
        canActivate : [AuthGuard]
      },

    ]

  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: 'reset-password/:token',
    component: ResetPasswordComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
