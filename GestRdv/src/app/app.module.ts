import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SecurityService } from '@core/services/security.service';
import { SECURITY_SERVICE_TOKEN } from '@core/services/interfaces/security.interface.service';


@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent 
  ],
  providers: [{ provide: SECURITY_SERVICE_TOKEN, useClass: SecurityService }],
  bootstrap: [AppComponent]
})
export class AppModule { }