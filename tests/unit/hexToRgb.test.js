const hexToRgb = require("../../src/utils/hexToRgb");

test("converts hex to rgb", () => {
  expect(hexToRgb("#ffffff")).toEqual({ r: 255, g: 255, b: 255 });
});

test("throws error on invalid hex", () => {
  expect(() => hexToRgb("zzz")).toThrow();
});
