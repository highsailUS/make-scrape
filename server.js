import express from "express";
import cors from "cors";
import { scrapeJob } from "./scraper.js";

const app = express();

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: "*",                // You can restrict later
        methods: ["GET", "POST"],
        allowedHeaders: ["Content-Type"]
    })
);

// API: Scrape job details
app.post("/scrape", async (req, res) => {
    try {
        const { url } = req.body;

        if (!url || typeof url !== "string") {
            return res.status(400).json({ ok: false, error: "Missing or invalid URL" });
        }

        console.log("🔍 Scraping:", url);

        const job = await scrapeJob(url);

        if (!job || !job.title) {
            return res.status(404).json({ ok: false, error: "Job not found or incomplete scrape" });
        }

        return res.json({ ok: true, job });

    } catch (err) {
        console.error("❌ SCRAPER ERROR:", err);
        return res.status(500).json({ ok: false, error: "Scrape failed" });
    }
});

// Health check
app.get("/", (req, res) => {
    res.json({ ok: true, message: "Upwork scraper API online" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("🚀 Server running on port " + PORT);
});
