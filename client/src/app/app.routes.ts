import { Routes } from "@angular/router";
import { Login } from "./pages/authentication/login/login";
import { Registration } from "./pages/authentication/registration/registration";
import { LandingPage } from "./pages/landing-page/landing-page";
import { Home } from "./pages/logged-in/home/home";
import { authGuard } from "./guards/auth-guard";

export const routes: Routes = [
    {
        path: '',
        component: LandingPage,
    },
    {
        path:'login',
        component:Login,
    },
    {
        path:'registration',
        component:Registration,
    },
    {
        path:'home',
        component:Home,
        canActivate:[authGuard],
    },
    {
        path:'**',
        component:LandingPage,
    }
];
