import { authInterceptor } from './../interceptor/auth-interceptor';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestComponent } from './test-component';
import { TestService } from '../test-service';
import { TestSpyService } from '../test-spy-service';
import { firstValueFrom, map, Observable, of, Subject, switchMap, throwError, timer } from 'rxjs';
import { TestObservableService } from '../test-observable-service';
import { TestHttpService } from '../test-http-service';
import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { IProduct } from '../interface/product.interface';
import { ProductService } from '../product-service';

describe('TestComponent', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  const testServiceMock = {
    getCount: vi.fn().mockReturnValue(500)
  };

  const testObservableServiceMock = {
    getFruits: vi.fn().mockReturnValue(of(['Apple', 'Bannana'])),
    getPriceOfFruits: vi.fn().mockReturnValue(of(100, 200, 300))
  }

  const productServiceMock = {
    getProducts: vi.fn().mockReturnValue(of([
      { id: 1, name: 'TV' },
      { id: 2, name: 'PC' }
    ]))
  };

  beforeEach(async () => {
    testServiceMock.getCount.mockClear();
    testObservableServiceMock.getFruits.mockClear();

    await TestBed.configureTestingModule({
      imports: [TestComponent],
      providers: [
        {
          provide: TestService,
          useValue: testServiceMock
        },
        TestSpyService,
        {
          provide: TestObservableService,
          useValue: testObservableServiceMock
        },
        {
          provide: ProductService,
          useValue: productServiceMock
        },
        TestHttpService,
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    vi.clearAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial title', () => {
    fixture.detectChanges();

    expect(component.title()).toBe('Title')
  });

  it('should have changed title', () => {
    component.title.set('Vitest');

    fixture.detectChanges();

    expect(component.title()).toBe('Vitest')
  });

  it('should render title', () => {
    component.title.set('Vitest');

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#title')?.textContent).toBe('Vitest')
  });

  it('should have default note', () => {
    fixture.detectChanges();

    expect(component.note()).toBe('Note');
  });

  it('should receive note from parent', () => {
    fixture.componentRef.setInput('note', 'parent');

    fixture.detectChanges();

    expect(component.note()).toBe('parent');
  });

  it('should render note', () => {
    fixture.componentRef.setInput('note', 'parent');

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#note')?.textContent).toBe('parent');
  });

  it('should emit confirmed event', () => {
    const callback = vi.fn();

    component.confirmed.subscribe(callback);

    component.confirm();

    expect(callback).toHaveBeenCalledOnce();
    expect(callback).toHaveBeenCalledWith('Confirmed');
  });

  it('should emit confirmed event after button click', () => {
    let emmitedValue = '';
    component.confirmed.subscribe(value => emmitedValue = value);

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('#confirm');
    button.click();

    expect(emmitedValue).toBe('Confirmed');
  });

  it('should calculate price with vat', () => {
    fixture.detectChanges();

    expect(component.priceWithVat()).toBe(121);
  });

  it('should recalculate price when input changes', () => {
    fixture.componentRef.setInput('price', 200);

    fixture.detectChanges();

    expect(component.priceWithVat()).toBe(242);
  });

  it('should render calculated price', () => {
    fixture.componentRef.setInput('price', 200);

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#price-with-vat')?.textContent?.trim()).toBe('242');
  });

  it('should load count', () => {
    component.loadCount();

    expect(testServiceMock.getCount).toHaveBeenCalledOnce();
    expect(component.count()).toBe(500);
  });

  it('should render count', () => {
    component.loadCount();

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('#count')?.textContent?.trim()).toBe('500');
  });

  it('should load random', () => {
    const getNumberSpy = vi.spyOn(TestBed.inject(TestSpyService), 'getNumber');

    component.loadRandomNumber();

    expect(getNumberSpy).toHaveBeenCalledOnce();
    expect(component.random()).toBe(256);
  });

  it('should load fruits', () => {
    component.loadFruits();

    expect(testObservableServiceMock.getFruits).toHaveBeenCalledOnce();
    expect(component.fruits()).toEqual(['Apple', 'Bannana']);
    expect(component.error()).toBe('');
  });

  it('should load mock fruits', () => {
    testObservableServiceMock.getFruits.mockReturnValueOnce(of(['Pea']));
    component.loadFruits();

    expect(testObservableServiceMock.getFruits).toHaveBeenCalledOnce();
    expect(component.fruits()).toEqual(['Pea']);
  });

  it('should load fruits with error', () => {
    testObservableServiceMock.getFruits.mockReturnValueOnce(throwError(() => new Error('Server error')));
    component.loadFruits();

    expect(testObservableServiceMock.getFruits).toHaveBeenCalledOnce();
    expect(component.fruits()).toEqual([]);
    expect(component.error()).toBe('Server error');
  });

  it('should load price of fruits', () => {
    component.loadProceOfFruits();

    expect(component.priceOfFruits()).toBe(300);
  });

  it('should get first price of fruits', async () => {
    const price = await firstValueFrom(testObservableServiceMock.getPriceOfFruits());

    expect(price).toBe(100);
  });

  it('should load asynchronous price of fruits', async () => {
    testObservableServiceMock.getPriceOfFruits.mockReturnValueOnce(timer(100).pipe(map(() => 10)));

    const price = await firstValueFrom(testObservableServiceMock.getPriceOfFruits());

    expect(price).toBe(10);
  });

  it('should load products', () => {
    const service = TestBed.inject(TestHttpService);
    const httpMock = TestBed.inject(HttpTestingController);

    const expectedProducts: Array<IProduct> = [
      { id: 1, name: 'TV' },
      { id: 2, name: 'PC' }
    ];

    let result: Array<IProduct> = [];

    service.getProducts().subscribe(products => result = products);

    const request = httpMock.expectOne('/api/products');

    expect(request.request.method).toBe('GET');

    request.flush(expectedProducts);

    expect(result).toEqual(expectedProducts);
  });

  it('should try load product and handle server error', () => {
    const service = TestBed.inject(TestHttpService);
    const httpMock = TestBed.inject(HttpTestingController);

    let receiveError: HttpErrorResponse | undefined;

    service.getProducts().subscribe({
      next: () => { },
      error: err => receiveError = err
    });

    const request = httpMock.expectOne('/api/products');

    request.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error'
    });

    expect(receiveError).toBeInstanceOf(HttpErrorResponse);
    expect(receiveError?.status).toBe(500);
  });

  it('should create product', () => {
    const service = TestBed.inject(TestHttpService);
    const httpMock = TestBed.inject(HttpTestingController);

    const newProduct: IProduct = { name: 'Satelite' };

    let result: IProduct | undefined;

    service.createProduct(newProduct).subscribe(product => result = product);

    const request = httpMock.expectOne('/api/products');

    expect(request.request.method).toBe('POST');

    expect(request.request.body).toBe(newProduct);

    request.flush({ ...newProduct, id: 3 });

    expect(result?.id).toBe(3);
  });

  it('should load products with category params', () => {
    const service = TestBed.inject(TestHttpService);
    const httpMock = TestBed.inject(HttpTestingController);

    const category = 'tv';

    service.getProductsByNameCategory(category).subscribe();

    const request = httpMock.expectOne(req => req.url === '/api/products' && req.params.get('category') === category);

    expect(request.request.method).toBe('GET');

    request.flush([]);
  });

  it('should add auth header', () => {
    const http = TestBed.inject(HttpClient);
    const httpMock = TestBed.inject(HttpTestingController);

    http.get('api/products').subscribe();

    const request = httpMock.expectOne('api/products');

    expect(request.request.headers.get('Authorization')).toBe('Bearer my-secret-token');

    request.flush([]);
  });

  it('should get products on initialization', () => {
    fixture.detectChanges();

    expect(productServiceMock.getProducts).toHaveBeenCalledOnce();
  });

  it('should load products to signal', () => {
    fixture.detectChanges();

    expect(component.products()).toEqual([
      { id: 1, name: 'TV' },
      { id: 2, name: 'PC' }
    ]);
  });

  it('should show products in HTML', () => {
    fixture.detectChanges();

    const productList = fixture.nativeElement.querySelector('#product-list');

    expect(productList?.textContent).toContain('TV');
    expect(productList?.textContent).toContain('PC');
  });

  it('should show error message when load products fails', async () => {
    const errorMessage = 'Nepodařilo se načíst produkty.';

    fixture.destroy();

    productServiceMock.getProducts.mockReturnValueOnce(throwError(() => new Error('Server error')));

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;

    await fixture.whenStable();
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(component.errorMessage()).toBe(errorMessage);

    expect(element.querySelector('#error-message')?.textContent).toContain(errorMessage);
  });

  it('should display loading while products are loading', async () => {
    const productSubject = new Subject<Array<IProduct>>();

    fixture.destroy();

    productServiceMock.getProducts.mockReturnValueOnce(productSubject.asObservable());

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;

    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.loading()).toBe(true);

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('#loading-message')?.textContent).toContain('Načítám produkty...');

    productSubject.next([{ id: 1, name: 'TV' }]);

    expect(component.loading()).toBe(false);

    fixture.detectChanges();

    expect(element.querySelector('#loading-message')?.textContent).not.toContain('Načítám produkty...');
  });

  it('should unsubscribe when component is destroyed', async () => {
    let unsubscribed = false;

    fixture.destroy();

    productServiceMock.getProducts.mockReturnValue(
      new Observable<Array<IProduct>>(() => {
        return () => {
          unsubscribed = true;
        };
      })
    );

    fixture = TestBed.createComponent(TestComponent);

    await fixture.whenStable();
    fixture.detectChanges();

    expect(unsubscribed).toBe(false);

    fixture.destroy();

    expect(unsubscribed).toBe(true);
  });

});
;