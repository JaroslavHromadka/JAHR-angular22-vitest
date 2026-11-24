import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appRepeat]',
  standalone: true
})
export class Repeat {
  private templateRef = inject(TemplateRef<unknown>);
  private viewContainerRef = inject(ViewContainerRef);

  public appRepeat = input.required<number>();

  public constructor() {
    effect(() => {
      const count = this.appRepeat();

      this.viewContainerRef.clear();

      for(let i = 0; i < count; i++) {
        this.viewContainerRef.createEmbeddedView(this.templateRef, {
          $implicit: i + 1,
          index: i,
          first: i === 0,
          last: i === count - 1
        })
      }
    })
  }
}
