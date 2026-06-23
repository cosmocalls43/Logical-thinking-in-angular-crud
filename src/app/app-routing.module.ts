import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModalPopupComponent } from './pages/modal-popup/modal-popup.component';
import { SidePanelComponent } from './pages/side-panel/side-panel.component';

const routes: Routes = [
  { path: 'modal', component: ModalPopupComponent },
  { path: 'side-panel', component: SidePanelComponent },
  { path: '', redirectTo: '/modal', pathMatch: 'full' }, // Optional default route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
