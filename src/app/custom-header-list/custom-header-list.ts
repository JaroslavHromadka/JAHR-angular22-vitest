import { NgTemplateOutlet, NgComponentOutlet } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';

@Component({
  imports: [NgTemplateOutlet, NgComponentOutlet],
  selector: 'app-custom-header-list',
  styleUrl: './custom-header-list.css',
  templateUrl: './custom-header-list.html',
})
export class CustomHeaderList {
  public headerData = input<unknown>();

  public headerTemplate = input<TemplateRef<unknown>>();

  public rowData = input<Array<unknown>>();

  public rowTemplate = input<TemplateRef<unknown>>();
}
