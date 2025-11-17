import { load } from "cheerio";
import fetch from "node-fetch";

export async function scrapeJob(url) {
    const response = await fetch(url, {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122"
        }
    });

    const html = await response.text();
    const $ = load(html);

    return {
        url,
        title: $("h1").first().text().trim(),
        description: $("div[data-test='description']").text().trim(),
        budget: $("strong[data-test='budget']").text().trim() || null
    };
}
