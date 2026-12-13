import { describe, expect, it } from "vitest";
import { readAuthFields, validateLogin, validateSignup } from "./validate";

describe("readAuthFields", () => {
  it("trims name and email and lowercases email, but keeps the password as typed", () => {
    const fd = new FormData();
    fd.set("name", "  Ada ");
    fd.set("email", " Ada@Example.COM ");
    fd.set("password", " secret ");
    expect(readAuthFields(fd)).toEqual({
      name: "Ada",
      email: "ada@example.com",
      password: " secret ",
    });
  });

  it("treats missing fields as empty strings", () => {
    expect(readAuthFields(new FormData())).toEqual({ name: "", email: "", password: "" });
  });
});

describe("validateLogin", () => {
  it("accepts an email and any password", () => {
    expect(validateLogin({ email: "a@b.co", password: "x" })).toEqual({});
  });

  it("rejects a bad email and an empty password", () => {
    expect(validateLogin({ email: "nope", password: "" })).toEqual({
      email: expect.any(String),
      password: expect.any(String),
    });
  });
});

describe("validateSignup", () => {
  const valid = { name: "Ada", email: "ada@example.com", password: "12345678" };

  it("accepts valid input", () => {
    expect(validateSignup(valid)).toEqual({});
  });

  it("requires a name", () => {
    expect(validateSignup({ ...valid, name: "" })).toHaveProperty("name");
  });

  it("requires at least 8 password characters", () => {
    expect(validateSignup({ ...valid, password: "1234567" })).toHaveProperty("password");
  });

  it("rejects an invalid email", () => {
    expect(validateSignup({ ...valid, email: "ada@example" })).toHaveProperty("email");
  });
});
