import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IProduct } from './interface/product.interface';

@Service()
export class ProductService {
    public getProducts(): Observable<Array<IProduct>> {
        return of([
            { id: 1, name: 'TV' },
            { id: 2, name: 'PC' }
        ]);
    }
}
