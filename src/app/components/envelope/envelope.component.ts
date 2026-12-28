
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-envelope',
  standalone: true,
  templateUrl: './envelope.component.html',
  styleUrls: ['./envelope.component.scss']
})
export class EnvelopeComponent {
  isOpen = false;

  @Output() opened = new EventEmitter<void>();
  @Output() musicRequested = new EventEmitter<void>();

  openEnvelope(): void {
    if (this.isOpen) return;

    // Request music on the original seal click
    this.musicRequested.emit();

    this.isOpen = true;

    setTimeout(() => {
      this.opened.emit();
    }, 1000);
  }
}
