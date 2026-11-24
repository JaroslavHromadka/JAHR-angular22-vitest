import { ICar } from './interface/car.interface';
import { CustomListComponent } from './custom-list-component/custom-list-component';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Banner } from './banner/banner';
import { IUser } from './interface/user.interface';
import { CustomCard } from './custom-card/custom-card';
import { CastPipe } from './pipe/cast-pipe';
import { IHeader } from './interface/header.interface';
import { CustomHeaderList } from './custom-header-list/custom-header-list';

@Component({
  imports: [RouterOutlet, Banner, CustomListComponent, CustomHeaderList, CustomCard, CastPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('JAHR-angular22-vitest');

  public userType!: IUser;
  public headerType!: IHeader;
  public carType!: ICar;

  public users: IUser[] = [
    {
      name: 'Jan Novák',
      email: 'jan@example.com',
      role: 'Admin',
    },
    {
      name: 'Eva Svobodová',
      email: 'eva@example.com',
      role: 'User',
    },
  ];

  public header: IHeader = {
    title: 'Cars list',
    note: 'look at this'
  }

  public cars: Array<ICar> = [
    { brand: 'Skoda', type: 'Fabia', year: 1998 },
    { brand: 'Skoda', type: 'Felicia', year: 2001 }
  ]
}
