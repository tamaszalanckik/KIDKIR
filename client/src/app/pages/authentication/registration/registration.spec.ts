import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Registration } from "./registration";

describe("Registration", () => {
    let component: Registration;
    let fixture: ComponentFixture<Registration>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Registration],
        }).compileComponents();

        fixture = TestBed.createComponent(Registration);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });

    it("should fail registration validation (nothing provided)", () => {
        component.Register();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail registration validation (username provided)", () => {
        (component as any).username("example");
        component.Register();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail registration validation (username, email provided)", () => {
        (component as any).username.set("example");
        (component as any).email.set("example@freemail.hu");
        component.Register();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail registration validation (username, email, password provided)", () => {
        (component as any).username.set("example");
        (component as any).email.set("example@freemail.hu");
        (component as any).password.set("Password123!");
        component.Register();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail registration validation, password mismatch (username, email, password, password confirmation provided)", () => {
        (component as any).username.set("example");
        (component as any).email.set("example@freemail.hu");
        (component as any).password.set("Password123!");
        (component as any).confirmPassword.set("Password124!");
        component.Register();

        expect((component as any).errorMessage()).toEqual("A jelszavak nem egyeznek!");
    });

    it("should pass registration validation (username, email, password, password confirmation provided)", () => {
        (component as any).username.set("example");
        (component as any).email.set("example@freemail.hu");
        (component as any).password.set("Password123!");
        (component as any).confirmPassword.set("Password123!");
        component.Register();

        expect((component as any).errorMessage()).toEqual("");
    });
});
