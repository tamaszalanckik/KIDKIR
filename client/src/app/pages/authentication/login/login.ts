import { Component } from "@angular/core";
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


    nameOrEmail = "";
    password = "";
    errorMessage = "";

    validateLogin(){
        if(this.authService.login(this.nameOrEmail,this.password).subscribe({
                }))
            {
                this.router.navigate([""])
            }
        else
            {
                this.errorMessage = "Hibás e-mail vagy jelszó"
            }
    }
}
