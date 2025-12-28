const shortid = require("shortid");
const URL = require("../models/url");

// Function to create a new shortened URL
async function generateNewShortURL(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: 'url is required' });

    const shortID = shortid.generate(); // <-- Correct way to generate shortId

    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy: req.user ? req.user._id : undefined, // Add user if available
    });

    // Fetch all URLs for the logged-in user (or all if not using auth)
    const allurls = req.user
        ? await URL.find({ createdBy: req.user._id })
        : await URL.find({});

    // Render home.ejs and pass the new shortId as 'id'
    return res.render("home", {
        urls: allurls,
        id: shortID, // Pass the generated id here
    });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    if (!result) {
        return res.status(404).json({ error: "Short URL not found" });
    }
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

// Function to handle redirect from short URL
async function handleRedirect(req, res) {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        }
    );

    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    return res.redirect(entry.redirectURL);
}

async function getAllUrls(req, res) {
    const allUrls = await URL.find({});
    res.json({
        totalUrls: allUrls.length,
        urls: allUrls
    });
}

module.exports = {
    generateNewShortURL,
    handleRedirect,
    handleGetAnalytics,
    getAllUrls,
};