import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Login } from "./login";

describe("Login", () => {
    let component: Login;
    let fixture: ComponentFixture<Login>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Login],
        }).compileComponents();

        fixture = TestBed.createComponent(Login);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });

    it("should fail login validation (provided nothing)", () => {
        component.validateLogin();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail login validation (nameOrEmail provided)", () => {
        (component as any).nameOrEmail.set("example@freemail.hu");
        component.validateLogin();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should fail login validation (password provided)", () => {
        (component as any).password.set("Password123!");
        component.validateLogin();

        expect((component as any).errorMessage()).toEqual("Minden mező kitöltése kötelező!");
    });

    it("should pass login validation (nameOrEmail, password provided)", () => {
        (component as any).nameOrEmail.set("example@freemail.hu");
        (component as any).password.set("Password123!");
        component.validateLogin();

        expect((component as any).errorMessage()).toEqual("");
    });
});
