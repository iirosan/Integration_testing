const express = require("express");
const hexToRgb = require("../utils/hexToRgb");

const router = express.Router();

router.get("/hex-to-rgb", (req, res) => {
  const hex = req.query.hex;

  try {
    const rgb = hexToRgb(hex);
    res.status(200).json({
      hex: hex,
      rgb: rgb,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
});

module.exports = router;
