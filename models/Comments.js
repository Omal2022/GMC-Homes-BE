const mongoose = require("mongoose");
const { Schema } = mongoose;

const commentSchema = new Schema(
    {
        post: {
            type: Schema.Types.ObjectId,
            ref: "Post",   // Reference to Post model
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            required: true,
            trim: true,
        },
        commentText: {
            type: String,
            required: true,
            trim: true,
        },
        time: {
            type: String,
            default: () => new Date().toLocaleTimeString(),
        },
        commentDate: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true } // adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("Comment", commentSchema);
