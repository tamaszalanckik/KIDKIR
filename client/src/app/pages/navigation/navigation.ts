import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AuthService } from "../../services/auth-service";

@Component({
    imports: [RouterLink],
    selector: "app-navigation",
    styleUrl: "./navigation.scss",
    templateUrl: "./navigation.html",
})
export class Navigation {
    protected readonly authService = inject(AuthService)

    logout(){
        this.authService.logout().subscribe({})
        console.log(this.authService.session)
    }
}
