import { Component, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth-service";


@Component({
    imports: [RouterLink],
    selector: "app-navigation",
    styleUrl: "./navigation.scss",
    templateUrl: "./navigation.html",
})
export class Navigation {
    protected readonly authService = inject(AuthService)
    protected readonly router = inject(Router);

    logout(){
        this.authService.logout().subscribe({
            next: () => {
                this.router.navigate([""])
            },
        });
    }
}
