import { Service, signal } from '@angular/core';

@Service()
export class BannerService {
    public currentUser = signal<{ name: string } | null>(null);

    login() {
        this.currentUser.set({ name: 'Bob' });
    }
}
