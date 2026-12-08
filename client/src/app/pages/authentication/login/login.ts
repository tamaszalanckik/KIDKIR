import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AuthService } from "../../../services/auth-service";
import { Router } from "@angular/router";

@Component({
    imports: [FormsModule],
    selector: "app-login",
    styleUrl: "./login.scss",
    templateUrl: "./login.html",
})
export class Login {
    constructor(private authService: AuthService, private router: Router) {}


    nameOrEmail = signal<string>("");
    password = signal<string>("");
    errorMessage = signal<string>("");

    validateLogin(){
        this.authService.login(this.nameOrEmail(),this.password()).subscribe((res) => {
            this.authService.session.set(res.headers.get("session") ?? "")
            console.log(this.authService.session())
        })
         
    }
}
