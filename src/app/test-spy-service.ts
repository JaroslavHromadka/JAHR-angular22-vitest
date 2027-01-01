import { Service } from '@angular/core';

@Service()
export class TestSpyService {
    public getNumber(): number {
        return 256;
    }
}
