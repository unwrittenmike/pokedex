import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";
describe.each([
  {
    input: "",
    expected: [],
  },
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "hello world again",
    expected: ["hello", "world", "again"],
  },
  // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toEqual(expected);
  });
});
