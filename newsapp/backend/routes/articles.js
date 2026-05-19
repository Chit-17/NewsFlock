const express = require('express');
const router = express.Router();
const fetchuser = require('../middleware/fetchuser');
const SavedArticle = require('../models/SavedArticle');

// ROUTE 1: Save an article using: POST "/api/articles/save". Login required
router.post('/save', fetchuser, async (req, res) => {
    try {
        const { title, description, url, urlToImage, publishedAt, author, source } = req.body;
        
        // Check if already saved
        const existing = await SavedArticle.findOne({ user: req.user.id, url });
        if (existing) {
            return res.status(400).json({ error: "Article already saved" });
        }

        const savedArticle = new SavedArticle({
            user: req.user.id,
            title,
            description,
            url,
            urlToImage,
            publishedAt,
            author,
            source
        });

        const article = await savedArticle.save();
        res.json({ success: true, article });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

// ROUTE 2: Fetch all saved articles using: GET "/api/articles/saved". Login required
router.get('/saved', fetchuser, async (req, res) => {
    try {
        const articles = await SavedArticle.find({ user: req.user.id }).sort({ date: -1 });
        res.json(articles);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

// ROUTE 3: Delete a saved article using: DELETE "/api/articles/unsave". Login required
router.delete('/unsave', fetchuser, async (req, res) => {
    try {
        const { url } = req.body;
        const article = await SavedArticle.findOneAndDelete({ user: req.user.id, url });
        if (!article) {
            return res.status(404).json({ error: "Article not found or not owned by user" });
        }
        res.json({ success: true, message: "Article unsaved successfully" });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;
