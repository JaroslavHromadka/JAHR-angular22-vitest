import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Repeat } from './repeat';

@Component({
  standalone: true,
  imports: [Repeat],
  template: `
    <ng-container *appRepeat="3; let item; let isFirst = first; let isLast = last">
      <span class="item">{{ item }}:{{ isFirst }}:{{ isLast }}</span>
    </ng-container>
  `,
})
class HostComponent {}

describe('Repeat', () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should repeat the template for the given count', () => {
    const items = fixture.nativeElement.querySelectorAll('.item');

    expect(items.length).toBe(3);
    expect(items[0].textContent.trim()).toBe('1:true:false');
    expect(items[1].textContent.trim()).toBe('2:false:false');
    expect(items[2].textContent.trim()).toBe('3:false:true');
  });
});
