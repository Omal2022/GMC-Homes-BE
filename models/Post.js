const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    postImg: {
        type: String,
        default: 'https://www.uoe.co.uk/wp-content/uploads/2018/07/Post-box-1.jpg',
    },
    likes: {
        type: Number,
        default: 0,
    },
    category: String,
    tags: [String],
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);