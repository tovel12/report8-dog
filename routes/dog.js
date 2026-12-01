const express = require('express');
const router = express.Router();
router.get('/', async (req, res) => {
  try {
    const r = await fetch('https://dog.ceo/api/breeds/image/random');
    const d = await r.json();
    res.json(d);
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});
module.exports = router;
