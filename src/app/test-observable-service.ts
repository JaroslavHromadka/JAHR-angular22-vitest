import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';

@Service()
export class TestObservableService {
    public getFruits(): Observable<Array<string>> {
        return of(['Apple', 'Bannana']);
    }

    public getPriceOfFruits(): Observable<number> {
        return of(100, 200, 300);
    }
}
