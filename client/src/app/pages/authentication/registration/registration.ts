import { Component, inject, signal } from "@angular/core";
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { Role } from "../../../models/enums/role";
import { Router } from "@angular/router";
import { AuthService } from "../../../services/auth-service";

@Component({
    imports: [ReactiveFormsModule],
    selector: "app-registration",
    styleUrl: "./registration.scss",
    templateUrl: "./registration.html",
})
export class Registration {
    protected readonly authService = inject(AuthService);
    protected readonly router = inject(Router);
    protected readonly Role = Role;
    protected session = signal<string>("");

    registrationForm = new FormGroup({
        username: new FormControl<string>("",[Validators.required,Validators.minLength(8),Validators.maxLength(20)]),
        email: new FormControl<string>("",[Validators.required, Validators.email]),
        password: new FormControl<string>("",[Validators.required,Validators.minLength(12),Validators.maxLength(100)]),
        confirmpassword: new FormControl<string>("",[Validators.required,Validators.minLength(12),Validators.maxLength(100)]),
        role: new FormControl<Role>(Role.student,[Validators.required]),
    },{validators:this.IsEquals})
    
    protected username = signal<string>("");
    protected email = signal<string>("");
    protected password = signal<string>("");
    protected confirmPassword = signal<string>("");
    protected role = signal<Role>(Role.student);
    protected errorMessage = signal<string>("");


    IsEquals(g: AbstractControl): ValidationErrors | null
    {
        const password = g.get("password")?.value;
        const confirmpassword = g.get("confirmpassword")?.value;

        if(!password || !confirmpassword) return null;

        return password === confirmpassword ? null : { passwordMismatch: true };;
    }

    Submit(){
        this.username.set(this.registrationForm.getRawValue().username!);
        this.email.set(this.registrationForm.getRawValue().email!);
        this.password.set(this.registrationForm.getRawValue().password!);
        this.confirmPassword.set(this.registrationForm.getRawValue().confirmpassword!);
        this.role.set(this.registrationForm.getRawValue().role!);
        this.Register();
    }

    Register(){
        this.authService.register(this.username(),this.email(),this.password(),this.confirmPassword(),this.role()).subscribe({
            next: (res) => {
                this.authService.session.set(res.headers.get("session") ?? "")
                if(res.status == 200){
                    this.errorMessage.set("Sikeres regisztráció!");
                    this.router.navigate(["/home"]);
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

