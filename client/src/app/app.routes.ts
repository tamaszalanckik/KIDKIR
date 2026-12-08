import { Routes } from "@angular/router";
import { Home } from "./pages/home/home";
import { Login } from "./pages/authentication/login/login";
import { Registration } from "./pages/authentication/registration/registration";

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path:'login',
        component:Login,
    },
    {
        path:'registration',
        component:Registration,
    }
];
