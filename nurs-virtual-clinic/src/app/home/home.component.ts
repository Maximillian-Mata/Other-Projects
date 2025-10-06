import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { HttpService } from '../http.service';
import { SRCSET_ATTRS } from '@angular/core/src/sanitization/html_sanitizer';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {

  @ViewChild('youtube') youtube;

  @ViewChild('feedback') feedback;

  data: any = {};

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private httpService: HttpService
  ) {
    this.initialize();
  }

  ngAfterViewInit() {
  }

  ngOnInit() {
  }

  ready = false;

  async initialize() {
    let res = await this.httpService.getLocalJSON(this.route.snapshot.data['dataPath']);
    this.data = res;
    this.ready = true;
    console.log('data ready', res);
  }

  secondaryMenu: {
    active: boolean;
    id: string;
  } = {
    active: false,
    id: ''
  }

  modal: {
    video: boolean;
    chart: boolean;
  } = {
    video: false,
    chart: false
  }

  interactionFeedback = {
    active: false,
    choice: {}
  }

  receiveFeedbackEvent($event) {
    if ($event.action === 'addHighlight') {
      this.addHighlight($event.data);
    } else if ($event.action === 'removeHighlight') {
      this.removeHighlight();
    }
  }

  nextQuestion() {
    this.interactionFeedback.active = false;
    this.data.interaction.index++;
  }

  checkOneByOne(i) {
    if (this.data.interaction.oneByOne) {
      if (i === this.data.interaction.index) {
        return true;
      }
      return false;
    }
    return true;
  }

  addHighlight(item) {
    if (item.src) {
      this.data.background.overlay.src = item.src;
      this.data.background.overlay.alt = item.alt;
      this.data.background.overlay.active = true;
    }
  }

  removeHighlight() {
    this.data.background.overlay.active = false;
  }

  openChartModal() {
    this.closeAllMenusAndModals();
    this.modal.chart = true;
  }

  openSecondaryMenu(id: string) {
    this.closeAllModals();
    this.secondaryMenu.id = id;
    this.secondaryMenu.active = true;
  }

  closeAllMenusAndModals() {
    this.closeAllModals();
    this.closeSecondaryMenu();
  }

  closeSecondaryMenu() {
    this.secondaryMenu.active = false;
  }

  closeAllModals() {
    this.videoStop();
    this.modal.video = false;
    if (this.feedback) {
      this.feedback.closeFeedback();
    }
    this.modal.chart = false;
  }

  // YouTube player

  videoPlay(src) {
    this.youtube.videoPlay(src);
    this.modal.video = true;
  }

  videoStop() {
    this.youtube.videoStop();
  }

}
