const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        app: "AKM DOWNLOADER",
        developer: "ASLAM KHAN",
        status: "ONLINE",
        version: "1.0.0"
    });
});

app.post("/api/analyze", (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            success: false,
            message: "URL is required"
        });
    }

    let parsed;

    try {
        parsed = new URL(url);
    } catch {
        return res.status(400).json({
            success: false,
            message: "Invalid URL"
        });
    }

    if (parsed.protocol !== "https:") {
        return res.status(400).json({
            success: false,
            message: "HTTPS URLs only"
        });
    }

    const host = parsed.hostname.toLowerCase();

    const providers = {
        "youtube.com": "YouTube",
        "youtu.be": "YouTube",
        "tiktok.com": "TikTok",
        "facebook.com": "Facebook",
        "fb.watch": "Facebook"
    };

    const provider = Object.entries(providers).find(
        ([domain]) => host === domain || host.endsWith("." + domain)
    );

    if (!provider) {
        return res.status(400).json({
            success: false,
            message: "Unsupported platform"
        });
    }

    res.json({
        success: true,
        platform: provider[1],
        message: "Link validated. Media extraction is not yet connected.",
        downloadable: false
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("AKM DOWNLOADER BACKEND RUNNING");
});
