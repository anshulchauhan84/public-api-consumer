const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const NEWS_API_URL = "https://newsapi.org/v2/everything";

// Health check
app.get("/", (req, res) => {
    res.send("News API Backend is running");
});

// News endpoint
app.get("/api/news", async (req, res) => {
    const query = req.query.q || "india";

    try {
        const response = await axios.get(NEWS_API_URL, {
            params: {
                q: query,
                pageSize: 20,
                sortBy: "publishedAt",
                apiKey: process.env.NEWS_API_KEY,
            },
        });

        res.json(response.data);
    } catch (error) {
        if (error.response) {
            // API error (rate limit, invalid key, etc.)
            res.status(error.response.status).json({
                message: error.response.data.message || "News API error",
            });
        } else {
            // Network or server error
            res.status(500).json({ message: "Server error" });
        }
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
