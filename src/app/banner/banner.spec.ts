import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Banner } from './banner';
import { inputBinding, outputBinding, signal } from '@angular/core';
import { BannerService } from '../banner-service';

describe('Banner', () => {
  let component: Banner;
  let fixture: ComponentFixture<Banner>;
  let warningText = signal('warning');
  const onResultClickMock = vi.fn();
  let bannerServiceMock: BannerService;

  beforeEach(async () => {
    vi.clearAllMocks();

    const mockBannerService = {
      currentUser: signal<{ name: string } | null>(null),
      login: vi.fn()
    }

    await TestBed.configureTestingModule({
      imports: [Banner],
      providers: [
        { provide: BannerService, useValue: mockBannerService }
      ]
    }).compileComponents();

    bannerServiceMock = TestBed.inject(BannerService);

    fixture = TestBed.createComponent(Banner, {
      bindings: [
        inputBinding('warning', warningText),
        outputBinding('result', onResultClickMock)
      ]
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display header', () => {
    const header: HTMLElement = fixture.nativeElement.querySelector('#header');

    expect(header).toBeTruthy();
    expect(header?.textContent).toEqual('JAHR test');
  });

  it('should change header', async () => {
    const newHeader = 'JAHR';

    const header: HTMLElement = fixture.nativeElement.querySelector('#header');

    component.header.set(newHeader);

    await fixture.whenStable();

    expect(header?.textContent).toEqual(newHeader);
  });

  it('should display warning', () => {
    const header: HTMLElement = fixture.nativeElement.querySelector('#warning');

    expect(header).toBeTruthy();
    expect(header?.textContent).toEqual('warning');
  });

  it('should change warning', async () => {
    const newWarning = `don't do it again`;

    const header: HTMLElement = fixture.nativeElement.querySelector('#warning');

    warningText.set(newWarning);

    await fixture.whenStable();

    expect(header?.textContent).toEqual(newWarning);
  });

  it('should emit value 5 on click', async () => {
    const button = fixture.nativeElement.querySelector('#btn-result');
    button.click();

    await fixture.whenStable();

    expect(onResultClickMock).toHaveBeenCalledTimes(1);
    expect(onResultClickMock).toHaveBeenCalledWith(5);
  });

  it('should emit multiple', async() => {
    const button = fixture.nativeElement.querySelector('#btn-multiple-result');
    button.click();

    await fixture.whenStable();

    expect(onResultClickMock).toHaveBeenCalledTimes(2);

    expect(onResultClickMock.mock.calls).toEqual([[1], [2]]);

    expect(onResultClickMock).toHaveBeenNthCalledWith(1, 1);
    expect(onResultClickMock).toHaveBeenNthCalledWith(2, 2);
  });

  it('should button login is visible', async() => {
    bannerServiceMock.currentUser.set(null);

    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('#btn-login');

    expect(button).toBeTruthy();
    expect(button.textContent).toBe('Login in');
  });

  it('should show welcome', async() => {
    const name = 'Bob';
    bannerServiceMock.currentUser.set({ name });

    await fixture.whenStable();

    const welcome = fixture.nativeElement.querySelector('#p-welcome');

    expect(welcome).toBeTruthy();
    expect(welcome.textContent).toBe(`Welcome, ${name}!`);
  });

  it('should call loagin after click on button', async() => {
    const name = 'Bob';
    bannerServiceMock.currentUser.set(null);
    vi.spyOn(bannerServiceMock, 'login').mockImplementation(() => bannerServiceMock.currentUser.set({name}));

    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('#btn-login');
    button.click();

    await fixture.whenStable();

    const welcome = fixture.nativeElement.querySelector('#p-welcome');

    expect(bannerServiceMock.login).toHaveBeenCalledOnce();
    expect(welcome.textContent).toBe(`Welcome, ${name}!`);
    expect(component.bannerService.currentUser()?.name).toBe(name);
  });
});
