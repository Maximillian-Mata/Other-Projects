import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-option-feedback',
  templateUrl: './option-feedback.component.html',
  styleUrls: ['./option-feedback.component.scss']
})
export class OptionFeedbackComponent implements OnInit {

  @Input('data') items: any;

  @Output() feedbackEvent = new EventEmitter<any>();

  constructor() { }

  ngOnInit() {
  }

  feedback = {
    active: false,
    item: {}
  }

  openFeedback(item) {
    this.addHighlight(item);
    this.feedback.item = item;
    this.feedback.active = true;
  }

  closeFeedback() {
    this.feedback.active = false;
    this.removeHighlight();
  }

  addHighlight(item) {
    this.feedbackEvent.emit({
      action: 'addHighlight',
      data: item
    });
  }

  removeHighlight() {
    this.feedbackEvent.emit({
      action: 'removeHighlight'
    });
  }

}
