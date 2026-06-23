import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ModalPopupComponent } from './pages/modal-popup/modal-popup.component';
import { SidePanelComponent } from './pages/side-panel/side-panel.component';
import { AppRoutingModule } from './app-routing.module';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [AppComponent, ModalPopupComponent, SidePanelComponent],
  imports: [BrowserModule, FormsModule, AppRoutingModule, CommonModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
