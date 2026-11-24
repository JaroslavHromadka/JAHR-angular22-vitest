import { NgTemplateOutlet } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-custom-card',
  styleUrl: './custom-card.css',
  templateUrl: './custom-card.html',
})
export class CustomCard {
  public headerTemplate = input<TemplateRef<unknown>| null>(null);
}
