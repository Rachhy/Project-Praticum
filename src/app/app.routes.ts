import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Projects } from './pages/projects/projects';
import { Register } from './pages/register/register';
import { Students } from './pages/students/students';
import { SubmitProject } from './pages/submit-project/submit-project';
import { Competition } from './pages/competition/competition';
import { Profile } from './pages/profile/profile';
import { About } from './pages/about/about';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
        component: Home
    },
    {
        path:'dashboard',
        component: Dashboard
    },
    {
        path:'login',
        component: Login
    },
    {
        path:'projects',
        component: Projects
    },
    {
        path:'register',
        component: Register
    },
    {
        path:'students',
        component: Students
    },
    {
        path:'submit-project/:id',
        component: SubmitProject
    },
    {
        path:'competition',
        component: Competition
    },
    {
        path:'profile',
        component: Profile
    },
    {
        path:'about',
        component: About
    },
];


