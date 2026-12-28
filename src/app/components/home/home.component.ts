
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  navigation = [
    { label: 'Home', target: 'home' },
    { label: 'Our Story', target: 'story' },
    { label: 'The Day', target: 'our-day' },
    { label: 'Entourage', target: 'entourage' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Attire', target: 'attire' },
    { label: 'RSVP', target: 'rsvp' }
  ];

  menuOpen = false;
  showBackToTop = false;

  // Detect window scrolling
  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollPosition =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop;

    this.showBackToTop = scrollPosition > 400;
  }

  // Close mobile menu using Escape key
  @HostListener('document:keydown.escape')
  closeMobileMenu(): void {
    this.menuOpen = false;
  }

  // Navigate to wedding sections
  scrollToSection(target: string): void {

    const section = document.querySelector<HTMLElement>(
      `#${target}`
    );

    if (!section) {
      console.error(`Target section not found: #${target}`);
      this.menuOpen = false;
      return;
    }

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest'
    });

    this.menuOpen = false;
  }

  // Return to top
  backToTop(): void {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

}
