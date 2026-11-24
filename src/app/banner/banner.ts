import { Component, inject, input, output, signal } from '@angular/core';
import { BannerService } from '../banner-service';
import { Repeat } from '../repeat';

@Component({
  imports: [Repeat],
  selector: 'app-banner',
  styleUrl: './banner.css',
  templateUrl: './banner.html',
})
export class Banner {
  public header = signal('JAHR test');

  public warning = input.required<string>();

  public result = output<number>();

  public bannerService = inject(BannerService);

  public onResult() {
    this.result.emit(5);
  }

  public onMultipleResult() {
    this.result.emit(1);
    this.result.emit(2);
  }
}
