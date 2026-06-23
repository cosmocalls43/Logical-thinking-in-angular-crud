import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-modal-popup',
  templateUrl: './modal-popup.component.html',
  styleUrls: ['./modal-popup.component.css'],
})
export class ModalPopupComponent implements OnInit {
  @ViewChild('myModal') formModal!: ElementRef;
  constructor() {}

  ngOnInit() {}
  addNew() {
    if (this.formModal) {
      this.formModal.nativeElement.style.display = 'block';
    }
  }
  closeModal() {
    if (this.formModal) {
      this.formModal.nativeElement.style.display = 'none';
    }
  }
}
