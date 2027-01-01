import { Service } from '@angular/core';

@Service()
export class TestService {
    getCount(): number {
        return 100;
    }
}
