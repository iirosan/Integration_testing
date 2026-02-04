function hexToRgb(hex) {
  if (!hex || typeof hex !== "string") {
    throw new Error("Hex value missing");
  }

  const cleanHex = hex.startsWith("#") ? hex.slice(1) : hex;

  if (!/^[0-9A-Fa-f]{6}$/.test(cleanHex)) {
    throw new Error("Invalid hex color");
  }

  return {
    r: parseInt(cleanHex.slice(0, 2), 16),
    g: parseInt(cleanHex.slice(2, 4), 16),
    b: parseInt(cleanHex.slice(4, 6), 16),
  };
}

module.exports = hexToRgb;
