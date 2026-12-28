
import { Component } from '@angular/core';

@Component({
  selector: 'app-rsvp',
  standalone: true,
  imports: [],
  templateUrl: './rsvp.component.html',
  styleUrl: './rsvp.component.scss',
})
export class RsvpComponent {

  async shareInvitation(): Promise<void> {

    const invitation = {
      title: 'Byron & Ivy | Wedding Invitation',
      text: 'You are invited to celebrate the wedding of Byron & Ivy on January 24, 2027 at 2:00 PM. We hope to celebrate this special day with you!',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(invitation);
      } else {
        await navigator.clipboard.writeText(invitation.url);
        alert('Wedding invitation link copied!');
      }
    } catch (error) {
      console.error('Sharing failed:', error);
    }

  }

}
