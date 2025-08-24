import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { UserDashComponent } from './shared/components/user-dash/user-dash.component';
import { UserFormComponent } from './shared/components/user-dash/user-form/user-form.component';
import { UserDetailsComponent } from './shared/components/user-dash/user-details/user-details.component';
import { ProdDashComponent } from './shared/components/prod-dash/prod-dash.component';
import { ProdFormComponent } from './shared/components/prod-dash/prod-form/prod-form.component';
import { ProdDetailsComponent } from './shared/components/prod-dash/prod-details/prod-details.component';
import { FairDashComponent } from './shared/components/fair-dash/fair-dash.component';
import { FairDetailsComponent } from './shared/components/fair-dash/fair-details/fair-details.component';
import { AuthComponent } from './shared/components/auth/auth.component';
import { AuthGuardGuard } from './shared/services/auth-guard.guard';
import { UserRoleGuard } from './shared/services/user-role.guard';
import { CanDeactivateGuard } from './shared/services/can-deactivate.guard';
import { UserResolverResolver } from './shared/services/user-resolver.resolver';

const routes: Routes = [
  {
    path:'',
    component:AuthComponent
  },
  {
    path:'home',
    component:HomeComponent
  },
  {
    path:'users',
    component:UserDashComponent,
    canActivate:[AuthGuardGuard,UserRoleGuard],
    canActivateChild:[AuthGuardGuard],
    
    data:{
        userRole:['admin','superAdmin']
    },
    resolve:{
      userObj:UserResolverResolver
    },

    children:[
      {
        path:'addUser',
        component:UserFormComponent
        
      },{
        path:':userId',
        component:UserDetailsComponent
      },{
        path:':userId/edit',
        component:UserFormComponent,
        canDeactivate:[CanDeactivateGuard]
      }
    ]
  },
  {
    path:'products',
    component:ProdDashComponent,
    children:[
      {
        path:'addProduct',
        component:ProdFormComponent
        
      },{
        path:':pid',
        component:ProdDetailsComponent
      },{
        path:':pid/edit',
        component:ProdFormComponent
      }
    ]
  },
  {
    path:'fairs',
    component:FairDashComponent,
    children:[
      {
        path:'addUser',
        component:UserFormComponent
        
      },{
        path:':fairId',
        component:FairDetailsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
