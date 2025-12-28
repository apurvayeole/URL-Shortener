// const express =require("express");
// const {generateNewShortURL, handleGetAnalytics} = require("../controllers/url");
// const router = express.Router();

// router.post("/", generateNewShortURL);

// // router.post("/analytics/:shortId", handleGetAnalytics)
// router.get("/analytics/:shortId", handleGetAnalytics);


// // router.post("/analytics/:shortId", handleGetAnalytics);

// router.get("/login", (req, res) => {
//   res.render("login", { error: null }); // Always provide error variable
// });

// const { getAllUrls } = require("../controllers/url");

// router.get("/all", getAllUrls);

// module.exports = router;


const express = require("express");
const { generateNewShortURL, handleGetAnalytics, getAllUrls } = require("../controllers/url");
const router = express.Router();

router.post("/", generateNewShortURL);
router.get("/analytics/:shortId", handleGetAnalytics);
router.get("/all", getAllUrls);

module.exports = router;