const express = require('express');
const Post = require('../models/Post');

const router = express.Router();

// fetch all posts
router.get("/all-posts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({message: "All posts fetched", posts});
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
    }catch (error) {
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
    }catch (error) {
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
    }catch (error) {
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
        res.status(200).json({ message: "Post deleted successfully", post: deleted  });
    }catch (error) {
        console.error("Error deleting post", error);
        res.status(500).json({ message: "Server Error" });
    }
});



// export router
module.exports = router;