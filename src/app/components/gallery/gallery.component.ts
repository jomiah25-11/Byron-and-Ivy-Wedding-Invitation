
import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  ChangeDetectorRef
} from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent implements OnInit, OnDestroy {

  // 20 WEDDING PHOTOS
  photos: string[] = Array.from(
    { length: 20 },
    (_, index) =>
      `assets/images/gallery/photo-${String(index + 1).padStart(2, '0')}.jpg`
  );

  activeIndex = 0;
  isPaused = false;
  isLightboxOpen = false;

  private autoplayInterval?: ReturnType<typeof setInterval>;
  private touchStartX = 0;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  // AUTOMATIC ROTATION

  startAutoplay(): void {
    this.stopAutoplay();

    this.autoplayInterval = setInterval(() => {
      if (!this.isPaused && !this.isLightboxOpen) {
        this.next();
        this.cdr.detectChanges();
      }
    }, 2500);
  }

  stopAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = undefined;
    }
  }

  // NAVIGATION

  next(): void {
    this.activeIndex =
      (this.activeIndex + 1) % this.photos.length;
  }

  previous(): void {
    this.activeIndex =
      (this.activeIndex - 1 + this.photos.length) %
      this.photos.length;
  }

  goTo(index: number): void {
    this.activeIndex = index;
  }

  // POSITION OF EACH PHOTO RELATIVE TO CENTER

  getOffset(index: number): number {
    const total = this.photos.length;
    let offset = index - this.activeIndex;

    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    return offset;
  }

  // RESPONSIVE 3D POSITION

  getCardTransform(index: number): string {
    const offset = this.getOffset(index);
    const screenWidth = window.innerWidth;

    let spacing = 175;

    if (screenWidth <= 540) {
      spacing = 105;
    } else if (screenWidth <= 768) {
      spacing = 130;
    }

    const depth = Math.max(
      0,
      180 - Math.abs(offset) * 65
    );

    const scale = Math.max(
      0.55,
      1 - Math.abs(offset) * 0.13
    );

    return `
      translateX(${offset * spacing}px)
      translateZ(${depth}px)
      rotateY(${offset * -35}deg)
      scale(${scale})
    `;
  }

  getCardOpacity(index: number): number {
    const offset = Math.abs(this.getOffset(index));

    return offset > 3
      ? 0
      : Math.max(0.2, 1 - offset * 0.22);
  }

  getCardZIndex(index: number): number {
    return 10 - Math.abs(this.getOffset(index));
  }

  // PHOTO COUNTER

  get currentPhotoNumber(): string {
    return String(this.activeIndex + 1).padStart(2, '0');
  }

  get totalPhotoNumber(): string {
    return String(this.photos.length).padStart(2, '0');
  }

  // LIGHTBOX

  openLightbox(): void {
    this.isLightboxOpen = true;
    this.isPaused = true;
  }

  closeLightbox(): void {
    this.isLightboxOpen = false;
    this.isPaused = false;
  }

  // KEYBOARD SUPPORT

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (!this.isLightboxOpen) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.next();
    } else if (event.key === 'ArrowLeft') {
      this.previous();
    }

    this.cdr.detectChanges();
  }

  // MOBILE SWIPE

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
    this.isPaused = true;
  }

  onTouchEnd(event: TouchEvent): void {
    const touchEndX = event.changedTouches[0].screenX;
    const difference = this.touchStartX - touchEndX;

    if (Math.abs(difference) > 45) {
      if (difference > 0) {
        this.next();
      } else {
        this.previous();
      }
    }

    this.isPaused = false;
    this.cdr.detectChanges();
  }
}
