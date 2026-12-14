import { expect, test, describe } from 'vitest'
import { isEmail, validUsername, validPassword } from '../src/utilities/validationUtils';

describe("Authentication tests", () => {
    describe("isEmail",() => {
        test("valid email",() => {
            const res = isEmail("eskuemailvagyok@ckik.com");
            expect(res).toBe(true);
        });

        test("Missing @",() => {
            const res = isEmail("eskuemailvagyokckik.com");
            expect(res).toBe(false);
        });

        test("Missing .com",() => {
            const res = isEmail("eskuemailvagyok@ckik");
            expect(res).toBe(false);
        });

        test("Includes exclamation mark",() => {
            const res = isEmail("eskuemaílvagyok@ckik.com");
            expect(res).toBe(false);
        });

        test("Includes uppercase letter",() => {
            const res = isEmail("Eskuemaílvagyok@ckik.com");
            expect(res).toBe(false);
        });
    });
    describe("validUsername",() => {
        test("Valid username",() => {
            const res = validUsername("Megfelelő név");
            expect(res).toBe(true);
        });
        test("Too long username",() => {
            const res = validUsername("megfelelőnévdetűlmegyamegadotthatáron");
            expect(res).toBe(false);
        });
        test("Too short username",() => {
            const res = validUsername("meg");
            expect(res).toBe(false);
        });
        test("Includes @",() => {
            const res = validUsername("megfelelőn@v");
            expect(res).toBe(false);
        });
        test("Includes numbers",() => {
            const res = validUsername("megf3l3l0név");
            expect(res).toBe(true);
        });
    });
    describe("validPassword",() => {
        test("Valid password",() => {
            const res = validPassword("Almafa12345!");
            expect(res).toBe(true);
        })
        test("Too short password",() => {
            const res = validPassword("A12345!");
            expect(res).toBe(false);
        })
        test("Too long password",() => {
            const res = validPassword("A12345!egyszaegyszarvumegsimogatnamhaigazilennedehatazisigyhatveszekegyethogysimogassamegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvuegyszaegyszarvu");
            expect(res).toBe(false);
        })
        test("Does not include special characters",() => {
            const res = validPassword("Havennekegyalmafat123");
            expect(res).toBe(false);
        })
        test("Does not include numbers",() => {
            const res = validPassword("Havennekegyalmafat@");
            expect(res).toBe(false);
        })
        test("Does not include letters",() => {
            const res = validPassword("@@@@@@@@@@@@@@@@@@@@@1223434");
            expect(res).toBe(false);
        })
        test("Does not include uppercase letters",() => {
            const res = validPassword("almafa12345!");
            expect(res).toBe(false);
        })
        test("Includes exclamation mark",() => {
            const res = validPassword("Almafá12345!");
            expect(res).toBe(false);
        })
    })
});