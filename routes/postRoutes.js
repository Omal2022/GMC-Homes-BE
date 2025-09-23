const express = require('express');
const router = express.Router();


// handle import Post model

const Post = require('../models/Post');
const Comment = require('../models/Comments');

// fetch all posts
router.get("/all-posts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ message: "All posts fetched", posts });
    } catch (error) {
        console.error("Error fetching posts", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// create a new post
router.post("/create-post", async (req, res) => {
    // get data from req body
    const { title, content, postImg, category, tags } = req.body;

    // validate required fields
    if (!title || !content || !category || !tags || !postImg) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const newPost = new Post({ title, content, postImg, category, tags });
        await newPost.save();
        res.status(201).json({ message: "Post created successfully", post: newPost });
    } catch (error) {
        console.error("Error creating post", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// get single post by id
router.get("/single-post/:id", async (req, res) => {
    const postId = req.params.id;
    try {
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post fetched", post });
    } catch (error) {
        console.error("Error fetching post", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// update a post by id
router.put("/update-post/:id", async (req, res) => {
    const postId = req.params.id;
    const { title, content, postImg, category, tags } = req.body;

    // validate required fields
    if (!title || !content || !category || !tags || !postImg) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const updatedPost = await Post.findByIdAndUpdate(
            postId,
            { title, content, postImg, category, tags },
            { new: true }
        );
        if (!updatedPost) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post updated successfully", post: updatedPost });
    } catch (error) {
        console.error("Error updating post", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// delete a post by id
router.delete("/delete-post/:id", async (req, res) => {
    const postId = req.params.id;
    try {
        const deletedPost = await Post.findByIdAndDelete(postId);
        if (!deletedPost) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.status(200).json({ message: "Post deleted successfully", post: deleted });
    } catch (error) {
        console.error("Error deleting post", error);
        res.status(500).json({ message: "Server Error" });
    }
});

// handle comments routes

// 1. Add a comment to a post
// 1. Add a comment to a post
router.post('/comment-post/:postId', async (req, res) => {
    const { postId } = req.params;
    const { name, email, content, commentText } = req.body;

    if (!name || !email || !content || !commentText) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const postExists = await Post.findById(postId); 
        if (!postExists) {
            return res.status(404).json({ message: "Post not found" });
        }

        const newComment = new Comment({
            post: postId,
            name,
            email,
            content,
            commentText,
        });

        await newComment.save();
        res.status(201).json({ message: "Comment added successfully", comment: newComment });
    } catch (error) {
        console.error('Error creating comment:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});


// 2. Fetch all comments for a post
router.get('/comments/:postId', async (req, res) => {
    const { postId } = req.params;
    try {
        const comments = await Comment.find({ post: postId }).sort({ createdAt: -1 });
        res.status(200).json({ message: "Comments fetched successfully", comments });
    } catch (error) {
        console.error('Error fetching comments:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 3. Update a comment by id
router.put('/update-comment/:id', async (req, res) => {
    const { id } = req.params;
    const { content, commentText } = req.body;

    try {
        const updatedComment = await Comment.findByIdAndUpdate(
            id,
            { content, commentText },
            { new: true }
        );
        if (!updatedComment) {
            return res.status(404).json({ message: "Comment not found" });
        }
        res.status(200).json({ message: "Comment updated successfully", updatedComment });
    } catch (error) {
        console.error('Error updating comment:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// 4. Delete a comment by id
router.delete('/delete-comment/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deletedComment = await Comment.findByIdAndDelete(id);
        if (!deletedComment) {
            return res.status(404).json({ message: "Comment not found" });
        }
        res.status(200).json({ message: "Comment deleted successfully", deletedComment });
    } catch (error) {
        console.error('Error deleting comment:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});



// export router
module.exports = router;