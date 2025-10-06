import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-youtube',
  templateUrl: './youtube.component.html',
  styleUrls: ['./youtube.component.scss']
})
export class YoutubeComponent implements OnInit {

  @ViewChild('videoPlaceholder') videoPlaceholder;

  ready = false;

  video;

  videoId: string;

  constructor(
    private router: Router
  ) {
    
  }

  ngOnInit() {
    this.initialize();
  }

  async initialize() {

    if ((<any>document).getElementById('youtube_api_script') === null) {
      let tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      tag.id = "youtube_api_script";
      let firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      (<any>window).onYouTubeIframeAPIReady = () => {
        this.runPlayer();
      };

    } else {

      this.runPlayer();

    }

  }

  runPlayer() {

      this.video = new (<any>window).YT.Player('video-placeholder', {
        height: 480,
        width: '100%',
        videoId: this.videoId,
        events: {
          'onReady': (event) => { this.onPlayerReady(event) },
          'onStateChange': (event) => { this.onPlayerStateChange(event) }
        },
        playerVars: {
          autoplay: 1,
          controls: 1,
          cc_load_policy: 1,
          modestbranding: 1,
          rel: 0,
          showInfo: 0
        }
      });

  }

  onPlayerReady(event) { 

    this.ready = true;
    
    console.log('YouTube ready');

  }

  done = false;

  onPlayerStateChange(event) {

    

    // if (event.data == YT.PlayerState.PLAYING && !this.done) {
    //   this.done = true;
    // }

    if (event.data === 0) {
      this.videoStop();
    }

  }

  videoPlay(src) {
    console.log('play');
    this.video.stopVideo();
    this.video.loadVideoById(src);
  }

  videoStop() {
    console.log('stop');
    this.video.stopVideo();
  }

}
