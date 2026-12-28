import {
  Component,
  Renderer2,
  ElementRef,
  OnInit,
  OnDestroy
} from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage implements OnInit, OnDestroy {

  isMusicPlaying = false;

  private floatingControls!: HTMLElement;

  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef
  ) {}

  ngOnInit(): void {
    const controls = this.elementRef.nativeElement
      .querySelector('.floating-wedding-controls');

    if (controls) {
      this.floatingControls = controls;

      this.renderer.appendChild(
        document.body,
        this.floatingControls
      );
    }
  }

  ngOnDestroy(): void {
    if (this.floatingControls?.parentNode) {
      this.renderer.removeChild(
        document.body,
        this.floatingControls
      );
    }
  }

  toggleMusic(): void {
    this.isMusicPlaying = !this.isMusicPlaying;
  }

  backToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    document.querySelector('ion-content')?.scrollToTop(500);
  }

}