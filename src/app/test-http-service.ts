import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct } from './interface/product.interface';

@Service()
export class TestHttpService {
    private _http = inject(HttpClient);

    getProducts(): Observable<Array<IProduct>> {
        return this._http.get<Array<IProduct>>('/api/products');
    }

    getProductsByNameCategory(category: string): Observable<Array<IProduct>> {
        return this._http.get<Array<IProduct>>('/api/products', { params: { category } });
    }

    createProduct(product: IProduct): Observable<IProduct> {
        return this._http.post<IProduct>('/api/products', product);
    }
}
