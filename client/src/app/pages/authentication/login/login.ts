import { Component, inject, signal } from "@angular/core";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { AuthService } from "../../../services/auth-service";
import { Router } from "@angular/router";

@Component({
    imports: [FormsModule, ReactiveFormsModule],
    selector: "app-login",
    styleUrl: "./login.scss",
    templateUrl: "./login.html",
})
export class Login {
    protected readonly authService = inject(AuthService);
    protected readonly router = inject(Router);

    loginForm = new FormGroup({
        nameOrEmail: new  FormControl<string>("",[Validators.required]),
        password: new  FormControl<string>("",[Validators.required]),
    })

    protected nameOrEmail = signal<string>("");
    protected password = signal<string>("");
    protected errorMessage = signal<string>("");

    Submit()
    {
        this.nameOrEmail.set(this.loginForm.getRawValue().nameOrEmail!);
        this.password.set(this.loginForm.getRawValue().password!);
        this.validateLogin();
    }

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
                    this.router.navigate(["/home"]);
                }
            },
            error: (err) => {
                this.errorMessage.set("Nincs ilyen felhasználó vagy rossz jelszó!");
            }
        })
    }        
}
