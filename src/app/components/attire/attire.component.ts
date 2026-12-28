
import {
  Component,
  OnDestroy,
  HostListener,
  Renderer2,
  ElementRef
} from '@angular/core';

interface AttireGuide {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-attire',
  standalone: true,
  imports: [],
  templateUrl: './attire.component.html',
  styleUrl: './attire.component.scss',
})
export class AttireComponent implements OnDestroy {

  attireGuides: AttireGuide[] = [
    {
      id: 'visitors',
      number: '01',
      category: 'FOR OUR WEDDING GUESTS',
      title: 'Guest Attire',
      description: 'Semi-formal attire in elegant shades of midnight blue, royal navy, dusty blue, and silver.',
      image: 'assets/images/attire/visitors-attire.png',
      alt: 'Byron and Ivy wedding guest semi-formal attire guide'
    },
    {
      id: 'entourage',
      number: '02',
      category: 'FOR OUR BELOVED ENTOURAGE',
      title: 'Entourage Attire',
      description: 'Coordinated dusty blue gowns for ladies and traditional Barong Tagalog for gentlemen.',
      image: 'assets/images/attire/entourage-attire.png',
      alt: 'Byron and Ivy wedding entourage attire guide'
    }
  ];

  selectedGuide: AttireGuide | null = null;

  private lightboxElement?: HTMLElement;

  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef
  ) {}

  openGuide(guide: AttireGuide): void {
    this.closeGuide();

    const attireSection =
      this.elementRef.nativeElement.querySelector('.attire-section');

    if (!attireSection) {
      console.error('Attire section not found.');
      return;
    }

    this.selectedGuide = guide;

    const overlay = this.renderer.createElement('div');
    this.renderer.addClass(overlay, 'attire-popup');

    const closeButton = this.renderer.createElement('button');
    this.renderer.addClass(closeButton, 'attire-popup-close');
    this.renderer.setAttribute(closeButton, 'type', 'button');
    this.renderer.setAttribute(closeButton, 'aria-label', 'Close preview');
    this.renderer.appendChild(
      closeButton,
      this.renderer.createText('×')
    );

    const content = this.renderer.createElement('div');
    this.renderer.addClass(content, 'attire-popup-content');

    const image = this.renderer.createElement('img');
    this.renderer.setAttribute(image, 'src', guide.image);
    this.renderer.setAttribute(image, 'alt', guide.alt);

    const downloadButton = this.renderer.createElement('button');
    this.renderer.addClass(downloadButton, 'attire-popup-download');
    this.renderer.setAttribute(downloadButton, 'type', 'button');

    this.renderer.appendChild(
      downloadButton,
      this.renderer.createText('↓ Download Attire Guide')
    );

    this.renderer.appendChild(content, image);
    this.renderer.appendChild(content, downloadButton);

    this.renderer.appendChild(overlay, closeButton);
    this.renderer.appendChild(overlay, content);

    this.renderer.listen(overlay, 'click', (event: Event) => {
      if (event.target === overlay) {
        this.closeGuide();
      }
    });

    this.renderer.listen(closeButton, 'click', () => {
      this.closeGuide();
    });

    this.renderer.listen(content, 'click', (event: Event) => {
      event.stopPropagation();
    });

    this.renderer.listen(downloadButton, 'click', () => {
      this.downloadGuide(guide);
    });

    // Append popup inside the Attire section only.
    this.renderer.appendChild(attireSection, overlay);

    this.lightboxElement = overlay;
  }

  closeGuide(): void {
    if (this.lightboxElement) {
      const parent = this.renderer.parentNode(this.lightboxElement);

      if (parent) {
        this.renderer.removeChild(parent, this.lightboxElement);
      }

      this.lightboxElement = undefined;
    }

    this.selectedGuide = null;
  }

  async downloadGuide(guide: AttireGuide): Promise<void> {
    try {
      const response = await fetch(guide.image);

      if (!response.ok) {
        throw new Error('Image file not found.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `${guide.id}-attire-guide.png`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1500);

    } catch (error) {
      console.error('Attire download error:', error);
      window.open(guide.image, '_blank');
    }
  }

  @HostListener('document:keydown.escape')
  handleEscapeKey(): void {
    this.closeGuide();
  }

  ngOnDestroy(): void {
    this.closeGuide();
  }
}
