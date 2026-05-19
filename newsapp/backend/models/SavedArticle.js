const mongoose = require('mongoose');
const { Schema } = mongoose;

const SavedArticleSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    url: {
        type: String,
        required: true
    },
    urlToImage: {
        type: String
    },
    publishedAt: {
        type: String
    },
    author: {
        type: String
    },
    source: {
        type: String
    },
    date: {
        type: Date,
        default: Date.now
    }
});

// Unique compound index to prevent duplicate saves per user
SavedArticleSchema.index({ user: 1, url: 1 }, { unique: true });

const SavedArticle = mongoose.model('savedarticle', SavedArticleSchema);
module.exports = SavedArticle;
