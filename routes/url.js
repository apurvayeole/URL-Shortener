
const express = require("express");
const { generateNewShortURL, handleGetAnalytics, getAllUrls } = require("../controllers/url");
const router = express.Router();

router.post("/", generateNewShortURL);
router.get("/analytics/:shortId", handleGetAnalytics);
router.get("/all", getAllUrls);

module.exports = router;