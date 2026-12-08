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

    Register(){
        if(this.password() == this.confirmPassword()){
            this.authService.register(this.username(),this.email(),this.password(),this.confirmPassword(),this.role()).subscribe((res) => {
                this.authService.session.set(res.headers.get("session") ?? "")
                console.log(this.authService.session())
            })
        }
    }
}
