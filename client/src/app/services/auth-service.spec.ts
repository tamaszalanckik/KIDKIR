import { TestBed } from "@angular/core/testing";
import { AuthService } from "./auth-service";
import { Observable } from "rxjs";
import { Role } from "../models/enums/role";

describe("AuthService", () => {
    let service: AuthService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(AuthService);
    });

    it("should be created", () => {
        expect(service).toBeTruthy();
    });

    it("should return an observable collection (login)", () => {
        const response = service.login("example@freemail.hu", "password123");

        expect(response).toBeInstanceOf(Observable);
    });

    it("should return an observable collection (register) (student)", () => {
        const response = service.register("example", "example@freemail.hu", "password123", "password123", Role.student);

        expect(response).toBeInstanceOf(Observable);
    });

    it("should return an observable collection (register) (teacher)", () => {
        const response = service.register("example", "example@freemail.hu", "password123", "password123", Role.teacher);

        expect(response).toBeInstanceOf(Observable);
    });

    it("should return an observable collection (logout)", () => {
        const response = service.logout();

        expect(response).toBeInstanceOf(Observable);
    });
});
