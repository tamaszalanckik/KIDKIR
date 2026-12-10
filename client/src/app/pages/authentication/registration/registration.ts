import { Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Role } from "../../../models/enums/role";
import { Router } from "@angular/router";
import { AuthService } from "../../../services/auth-service";

@Component({
    imports: [FormsModule],
    selector: "app-registration",
    styleUrl: "./registration.scss",
    templateUrl: "./registration.html",
})
export class Registration {
    protected readonly authService = inject(AuthService)
    protected readonly router = inject(Router);
    protected readonly Role = Role;

    protected username = signal<string>("");
    protected email = signal<string>("");
    protected password = signal<string>("");
    protected confirmPassword = signal<string>("");
    protected role = signal<Role>(Role.student);
    protected session = signal<string>("");
    protected errorMessage = signal<string>("");

    Register(){
        if(this.username() == "" || this.email() == "" || this.password() == "" || this.confirmPassword() == ""){
            this.errorMessage.set("Minden mező kitöltése kötelező!");
            return;
        }
        if(this.password() != this.confirmPassword()){
            this.errorMessage.set("A jelszavak nem egyeznek!");
            return;
        }
        this.authService.register(this.username(),this.email(),this.password(),this.confirmPassword(),this.role()).subscribe({
            next: (res) => {
                this.authService.session.set(res.headers.get("session") ?? "")
                if(res.status == 200){
                    this.errorMessage.set("Sikeres regisztráció!");
                }
            },
            error: (err) => {
                this.errorMessage.set("Hiba történt a regisztráció során!");
                if(err.status == 409){
                    this.errorMessage.set("Ez a felhasználónév vagy email már foglalt!");
                }
            }
        })
    }
 }

