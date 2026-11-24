import { NgTemplateOutlet } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';

@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-custom-list-component',
  styleUrl: './custom-list-component.css',
  templateUrl: './custom-list-component.html',
})
export class CustomListComponent<T> {
  public items = input<Array<T>>();

  public templateItem = input<TemplateRef<unknown>>();
}
