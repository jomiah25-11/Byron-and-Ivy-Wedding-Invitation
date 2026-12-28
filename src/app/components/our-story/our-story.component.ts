
import {
  Component,
  OnDestroy,
  OnInit,
  AfterViewInit,
  ChangeDetectorRef,
  ElementRef,
  ViewChild
} from '@angular/core';

interface StoryPhoto {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-our-story',
  standalone: true,
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.scss']
})
export class OurStoryComponent
  implements OnInit, AfterViewInit, OnDestroy {

  // ==========================================
  // FIRST STORY SECTION - UNCHANGED
  // ==========================================

  @ViewChild('storySection')
  storySection!: ElementRef<HTMLElement>;

  currentPhoto = 0;

  photos: StoryPhoto[] = [
    {
      src: 'assets/images/story-photo-1.jpg',
      alt: 'Byron and Ivy wedding photo 1'
    },
    {
      src: 'assets/images/story-photo-2.jpg',
      alt: 'Byron and Ivy wedding photo 2'
    },
    {
      src: 'assets/images/story-photo-3.jpg',
      alt: 'Byron and Ivy wedding photo 3'
    }
  ];

  private carouselInterval?: ReturnType<typeof setInterval>;
  private readonly carouselDelay = 4000;

  private touchStartX = 0;
  private readonly swipeThreshold = 40;

  // ==========================================
  // SECOND STORY SECTION - CINEMATIC CAROUSEL
  // ==========================================

  @ViewChild('highlightSection')
  highlightSection!: ElementRef<HTMLElement>;

  highlightPhotos: StoryPhoto[] = [
    {
      src: 'assets/images/story-highlight-1.jpg',
      alt: 'A beautiful moment together'
    },
    {
      src: 'assets/images/story-highlight-2.jpg',
      alt: 'Another special moment together'
    }
  ];

  currentHighlightPhoto = 0;

  private highlightInterval?: ReturnType<typeof setInterval>;
  private readonly highlightDelay = 5000;

  private highlightTouchStartX = 0;
  private readonly highlightSwipeThreshold = 40;

  // ==========================================
  // SCROLL OBSERVER
  // ==========================================

  private storyObserver?: IntersectionObserver;

  constructor(private cdr: ChangeDetectorRef) {}

  // ==========================================
  // INITIALIZATION
  // ==========================================

  ngOnInit(): void {
    // First Story carousel
    this.startCarousel();

    // Second Story carousel
    this.startHighlightCarousel();
  }

  ngAfterViewInit(): void {
    this.storyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;

          section.classList.toggle(
            'is-visible',
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.15
      }
    );

    // Observe First Story
    this.storyObserver.observe(
      this.storySection.nativeElement
    );

    // Observe Second Story
    this.storyObserver.observe(
      this.highlightSection.nativeElement
    );
  }

  // ==========================================
  // CLEANUP
  // ==========================================

  ngOnDestroy(): void {
    this.stopCarousel();
    this.stopHighlightCarousel();

    this.storyObserver?.disconnect();
  }

  // ==========================================
  // FIRST STORY CAROUSEL - UNCHANGED
  // ==========================================

  startCarousel(): void {
    this.stopCarousel();

    if (this.photos.length <= 1) return;

    this.carouselInterval = setInterval(() => {
      this.nextPhoto();
    }, this.carouselDelay);
  }

  stopCarousel(): void {
    if (this.carouselInterval !== undefined) {
      clearInterval(this.carouselInterval);
      this.carouselInterval = undefined;
    }
  }

  nextPhoto(): void {
    if (this.photos.length === 0) return;

    this.currentPhoto =
      (this.currentPhoto + 1) % this.photos.length;

    this.cdr.detectChanges();
  }

  previousPhoto(): void {
    if (this.photos.length === 0) return;

    this.currentPhoto =
      (this.currentPhoto - 1 + this.photos.length) % this.photos.length;

    this.cdr.detectChanges();
  }

  selectPhoto(index: number): void {
    if (index < 0 || index >= this.photos.length) return;

    this.currentPhoto = index;
    this.startCarousel();
    this.cdr.detectChanges();
  }

  onTouchStart(event: TouchEvent): void {
    if (event.changedTouches.length > 0) {
      this.touchStartX = event.changedTouches[0].screenX;
    }
  }

  onTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length === 0) return;

    const touchEndX = event.changedTouches[0].screenX;
    const swipeDistance = this.touchStartX - touchEndX;

    if (Math.abs(swipeDistance) < this.swipeThreshold) return;

    if (swipeDistance > 0) {
      this.nextPhoto();
    } else {
      this.previousPhoto();
    }

    this.startCarousel();
  }

  // ==========================================
  // SECOND STORY CAROUSEL - NEW METHODS
  // ==========================================

  startHighlightCarousel(): void {
    this.stopHighlightCarousel();

    if (this.highlightPhotos.length <= 1) return;

    this.highlightInterval = setInterval(() => {
      this.nextHighlightPhoto();
    }, this.highlightDelay);
  }

  stopHighlightCarousel(): void {
    if (this.highlightInterval !== undefined) {
      clearInterval(this.highlightInterval);
      this.highlightInterval = undefined;
    }
  }

  nextHighlightPhoto(): void {
    if (this.highlightPhotos.length === 0) return;

    this.currentHighlightPhoto =
      (this.currentHighlightPhoto + 1) %
      this.highlightPhotos.length;

    this.cdr.detectChanges();
  }

  previousHighlightPhoto(): void {
    if (this.highlightPhotos.length === 0) return;

    this.currentHighlightPhoto =
      (this.currentHighlightPhoto - 1 +
        this.highlightPhotos.length) %
      this.highlightPhotos.length;

    this.cdr.detectChanges();
  }

  onHighlightTouchStart(event: TouchEvent): void {
    if (event.changedTouches.length > 0) {
      this.highlightTouchStartX =
        event.changedTouches[0].screenX;
    }
  }

  onHighlightTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length === 0) return;

    const touchEndX = event.changedTouches[0].screenX;

    const swipeDistance =
      this.highlightTouchStartX - touchEndX;

    if (
      Math.abs(swipeDistance) <
      this.highlightSwipeThreshold
    ) return;

    if (swipeDistance > 0) {
      this.nextHighlightPhoto();
    } else {
      this.previousHighlightPhoto();
    }

    this.startHighlightCarousel();
  }
}
