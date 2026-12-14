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

    protected nameOrEmail = signal<string>("");
    protected password = signal<string>("");
    protected errorMessage = signal<string>("");


    validateLogin(){
        if(this.nameOrEmail() == "" || this.password() == ""){
            this.errorMessage.set("Minden mező kitöltése kötelező!");
            return;
        }
        this.authService.login(this.nameOrEmail(),this.password()).subscribe({
            next: (res) => {
                this.authService.session.set(res.headers.get("session") ?? "")
                if(res.status == 200){
                    this.errorMessage.set("Sikeres bejelentkezés!");
                }
            },
            error: (err) => {
                this.errorMessage.set("Nincs ilyen felhasználó vagy rossz jelszó!");
            }
        })
    }        
}
