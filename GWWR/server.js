const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");

const app = express();
app.use(cors());

// 🔥 Scrape real gold rate (example site)
app.get("/gold", async(req, res) => {
    try {
        const url = "https://www.goldratepakistan.com/";
        const response = await axios.get(url);
        const $ = cheerio.load(response.data);

        // ⚠️ selector may change depending on site
        let rateText = $("span.goldrate").first().text();

        // fallback parsing
        let rate = parseInt(rateText.replace(/[^0-9]/g, ""));

        res.json({
            karachi_24k_tola: rate
        });

    } catch (err) {
        res.json({
            error: "Failed to fetch real data"
        });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));