import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TableComponent } from './components/table/table.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginModalComponent } from './components/login-modal/login-modal.component';
import { CreateSolicitudModalComponent } from './components/create-solicitud-modal/create-solicitud-modal.component';

import { MaterialesService } from './services/materiales.service';
import { ConstruccionesService } from './services/construcciones.service';
import { TipoConstruccionService } from './services/tipo-construccion.service';
import { SolicitudesService } from './services/solicitudes.service';
import { AuthService } from './services/auth.service';
import { BasicAuthInterceptor } from './services/basic-auth.interceptor';

const routes: Routes = [
  { path: '', redirectTo: '/materiales', pathMatch: 'full' },
  { path: 'materiales', component: DashboardComponent, data: { type: 'materiales' } },
  { path: 'construcciones', component: DashboardComponent, data: { type: 'construcciones' } },
  { path: 'tipo-construccion', component: DashboardComponent, data: { type: 'tipo-construccion' } },
  { path: 'solicitudes', component: DashboardComponent, data: { type: 'solicitudes' } },
  { path: '**', redirectTo: '/materiales' }
];

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    TableComponent,
    DashboardComponent,
    LoginModalComponent,
    CreateSolicitudModalComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    MaterialesService,
    ConstruccionesService,
    TipoConstruccionService,
    SolicitudesService,
    AuthService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: BasicAuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }