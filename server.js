import express from "express";
import cors from "cors";
import { scrapeJob } from "./scraper.js";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/scrape", async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) return res.status(400).json({ error: "Missing URL" });

        const data = await scrapeJob(url);
        return res.json({ ok: true, job: data });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Scrape failed" });
    }
});

app.get("/", (req, res) => res.send("Upwork scraper API online"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
