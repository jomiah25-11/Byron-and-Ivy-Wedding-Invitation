import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef
} from '@angular/core';

@Component({
  selector: 'app-entourage',
  standalone: true,
  imports: [],
  templateUrl: './entourage.component.html',
  styleUrl: './entourage.component.scss',
})
export class EntourageComponent implements AfterViewInit, OnDestroy {

  private videoObserver?: IntersectionObserver;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    const video: HTMLVideoElement | null =
      this.elementRef.nativeElement.querySelector('.wedding-film');

    if (!video) return;

    video.muted = true;

    this.videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch((error) => {
              console.warn('Video autoplay was prevented:', error);
            });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    this.videoObserver.observe(video);
  }

  ngOnDestroy(): void {
    this.videoObserver?.disconnect();
  }
}