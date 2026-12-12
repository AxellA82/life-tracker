import { describe, expect, it } from "vitest";
import { pendingMigrations } from "./migrations";

describe("pendingMigrations", () => {
  it("returns files not yet applied, keeping order", () => {
    const files = ["001_init.sql", "002_notes.sql", "003_finances.sql"];
    expect(pendingMigrations(files, ["001_init.sql"])).toEqual([
      "002_notes.sql",
      "003_finances.sql",
    ]);
  });

  it("returns nothing when all are applied", () => {
    expect(pendingMigrations(["001_init.sql"], ["001_init.sql"])).toEqual([]);
  });
});
