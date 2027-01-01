import { TestObservableService } from './../test-observable-service';
import { Component, computed, DestroyRef, inject, input, OnInit, output, signal } from '@angular/core';
import { TestService } from '../test-service';
import { TestSpyService } from '../test-spy-service';
import { IProduct } from '../interface/product.interface';
import { ProductService } from '../product-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-test-component',
  styleUrl: './test-component.css',
  templateUrl: './test-component.html',
})
export class TestComponent implements OnInit {
  private _productService = inject(ProductService);
  private _destroyRef = inject(DestroyRef);

  public products = signal<Array<IProduct>>([]);
  public errorMessage = signal<string | null>(null);
  public loading = signal(false);

  ngOnInit(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this._productService.getProducts()
    .pipe(takeUntilDestroyed(this._destroyRef))
    .subscribe({
      next: products => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: error => {
        this.errorMessage.set('Nepodařilo se načíst produkty.');
        this.loading.set(false);
      }
    });
  }

  public title = signal('Title');
  public note = input<string>('Note');
  public confirmed = output<string>();

  public confirm(): void {
    this.confirmed.emit('Confirmed');
  }

  public price = input<number>(100);

  public priceWithVat = computed(() => this.price() * 1.21);

  private _testService = inject(TestService);
  private _testSpyService = inject(TestSpyService);
  private _testObservableService = inject(TestObservableService);

  public count = signal(0);
  public random = signal(0);
  public fruits = signal<Array<string>>([]);
  public error = signal<string>('');
  public priceOfFruits = signal<number>(0);

  public loadCount() {
    this.count.set(this._testService.getCount());
  }

  public loadRandomNumber() {
    this.random.set(this._testSpyService.getNumber());
  }

  public loadFruits() {
    this._testObservableService.getFruits().subscribe({
      next: fruits => this.fruits.set(fruits),
      error: err => this.error.set(err.message)
    });
  }

  public loadProceOfFruits() {
    this._testObservableService.getPriceOfFruits().subscribe(price => this.priceOfFruits.set(price));
  }
}
