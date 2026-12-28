
import {
  Component,
  ElementRef,
  ViewChild,
  HostListener
} from '@angular/core';

import { EnvelopeComponent } from './components/envelope/envelope.component';
import { HomeComponent } from './components/home/home.component';
import { OurStoryComponent } from './components/our-story/our-story.component';
import { OurDayComponent } from './components/our-day/our-day.component';
import { EntourageComponent } from './components/entourage/entourage.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { AttireComponent } from './components/attire/attire.component';
import { RsvpComponent } from './components/rsvp/rsvp.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    EnvelopeComponent,
    HomeComponent,
    OurStoryComponent,
    OurDayComponent,
    EntourageComponent,
    GalleryComponent,
    AttireComponent,
    RsvpComponent
  ],
})
export class AppComponent {

  showHome = false;
  menuOpen = false;

  navigation = [
    { label: 'Home', target: 'home' },
    { label: 'Our Story', target: 'story' },
    { label: 'The Day', target: 'our-day' },
    { label: 'Entourage', target: 'entourage' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Attire', target: 'attire' },
    { label: 'RSVP', target: 'rsvp' }
  ];

  @ViewChild('backgroundMusic')
  backgroundMusic!: ElementRef<HTMLAudioElement>;

  playMusic(): void {
    const audio = this.backgroundMusic.nativeElement;

    if (!audio.paused) return;

    audio.play().catch(error => {
      console.error('Music playback failed:', error);
    });
  }

  scrollToSection(target: string): void {
    const section = document.getElementById(target);

    if (!section) {
      console.error(`Section not found: ${target}`);
      this.menuOpen = false;
      return;
    }

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  closeMobileMenu(): void {
    this.menuOpen = false;
  }
  isMusicPlaying = false;

toggleMusic(): void {
  const audio = this.backgroundMusic.nativeElement;

  if (audio.paused) {
    audio.play().then(() => {
      this.isMusicPlaying = true;
    }).catch(error => {
      console.error('Music playback failed:', error);
    });
  } else {
    audio.pause();
    this.isMusicPlaying = false;
  }
  
}

}
