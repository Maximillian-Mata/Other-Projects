import { NgModule } from '@angular/core';
import { Routes, Router, RouterModule } from '@angular/router';

import { HomeComponent } from './home/home.component';



const routes: Routes = [
  {
    path: '',
    redirectTo: 'nurs701',
    pathMatch: 'full'
  },
  {
    path: 'nurs701',
    children: [
      {
        path: '',
        redirectTo: 'pv-1',
        pathMatch: 'full'
      },
      {
        path: 'pv',
        redirectTo: 'pv-1',
        pathMatch: 'full'
      },
      {
        path: 'pv-1',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs701/pv/data1.json' }
      },
      {
        path: 'pv-2',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs701/pv/data2.json' }
      },
      {
        path: 'rc',
        redirectTo: 'rc-1',
        pathMatch: 'full'
      },
      {
        path: 'rc-1',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs701/rc/data1.json' }
      },
      {
        path: 'rc-2',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs701/rc/data2.json' }
      }
    ]
  },
  {
    path: 'nurs325',
    children: [
      {
        path: '',
        redirectTo: 'larry-boyce',
        pathMatch: 'full'
      },
      {
        path: 'larry-boyce',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs325/larry-boyce/data.json' }
      },
      {
        path: 'mr-gomez',
        component: HomeComponent,
        data: { dataPath: 'assets/nurs325/mr-gomez/data.json' }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    useHash: true, 
    onSameUrlNavigation: 'reload'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { 

  constructor(
    router: Router,
  ) { 
    router.routeReuseStrategy.shouldReuseRoute = function() {
      return false;
    }
  }

}
