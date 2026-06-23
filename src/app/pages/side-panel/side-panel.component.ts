import { Component, OnInit, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-side-panel',
  templateUrl: './side-panel.component.html',
  styleUrls: ['./side-panel.component.css'],
})
export class SidePanelComponent implements OnInit {
  isSidePanelOpen: WritableSignal<boolean> = signal<boolean>(true);
  isCurrentView = signal<string>('List');
  constructor() {}

  ngOnInit() {}

  openSidePanel() {
    this.isSidePanelOpen.set(true);
  }
  closeSidePanel() {
    this.isSidePanelOpen.set(false);
  }
  toggleView() {
    this.isCurrentView.set(this.isCurrentView() == 'List' ? 'Form' : 'List');
  }
}
