
import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

@Component({
  selector: 'app-our-day',
  standalone: true,
  templateUrl: './our-day.component.html',
  styleUrl: './our-day.component.scss',
})
export class OurDayComponent implements
  OnInit,
  AfterViewInit,
  OnDestroy {

  private observer?: IntersectionObserver;
  private countdownInterval?: ReturnType<typeof setInterval>;

  days = '00';
  hours = '00';
  minutes = '00';
  seconds = '00';

  constructor(
    private elementRef: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  // COUNTDOWN TIMER
  ngOnInit(): void {
    this.updateCountdown();

    this.countdownInterval = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  private updateCountdown(): void {
    // January 24, 2027 — 2:00 PM Philippine Time
    const weddingDate = new Date(
      '2027-01-24T14:00:00+08:00'
    ).getTime();

    const difference = weddingDate - Date.now();

    if (difference <= 0) {
      this.days = '00';
      this.hours = '00';
      this.minutes = '00';
      this.seconds = '00';

      this.cdr.detectChanges();
      return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    this.days = String(
      Math.floor(totalSeconds / 86400)
    ).padStart(2, '0');

    this.hours = String(
      Math.floor((totalSeconds % 86400) / 3600)
    ).padStart(2, '0');

    this.minutes = String(
      Math.floor((totalSeconds % 3600) / 60)
    ).padStart(2, '0');

    this.seconds = String(
      totalSeconds % 60
    ).padStart(2, '0');

    this.cdr.detectChanges();
  }

  // SMOOTH SCROLL NAVIGATION
  scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  // SCROLL ANIMATIONS
  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add('is-visible');
          } else {
            element.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const animatedElements =
      this.elementRef.nativeElement.querySelectorAll('.reveal');

    animatedElements.forEach((element: Element) => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();

    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }
}
