import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule  } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TemplateComponent } from './template/template/template.component';
import { SideHeaderComponent } from './template/side-header/side-header.component';
import { TopHeaderComponent } from './template/top-header/top-header.component';
import { FooterComponent } from './template/footer/footer.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TopBarComponent } from './template/top-bar/top-bar.component';
import { LoginComponent } from './user/login/login.component';
import { ProfileComponent } from './user/profile/profile.component';
import { RegisterComponent } from './user/register/register.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { TimetableComponent } from './timetable/timetable.component';
import { ProfessorsComponent } from './professors/professors.component';
import { AdminRulesComponent } from './admin-rules/admin-rules.component';
import { BlockedSlotsComponent } from './blocked-slots/blocked-slots.component';
import { ProfessorAvailabilityComponent } from './professor-availability/professor-availability.component';
import { TimeSlotsComponent } from './time-slots/time-slots.component';
import { BuildingsComponent } from './buildings/buildings.component';
import { DepartmentsComponent } from './departments/departments.component';
import { RoomsComponent } from './rooms/rooms.component';
import { StudyProgramComponent } from './study-program/study-program.component';
import { GenerateTimetableComponent } from './generate-timetable/generate-timetable.component';
import { Rooms111Component } from './rooms111/rooms111.component';

@NgModule({
  declarations: [
    AppComponent,
    TemplateComponent,
    SideHeaderComponent,
    TopHeaderComponent,
    FooterComponent,
    DashboardComponent,
    TopBarComponent,
    LoginComponent,
    ProfileComponent,
    RegisterComponent,
    ResetPasswordComponent,
    TimetableComponent,
    ProfessorsComponent,
    AdminRulesComponent,
    BlockedSlotsComponent,
    ProfessorAvailabilityComponent,
    TimeSlotsComponent,
    BuildingsComponent,
    DepartmentsComponent,
    RoomsComponent,
    StudyProgramComponent,
    GenerateTimetableComponent,
    Rooms111Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
