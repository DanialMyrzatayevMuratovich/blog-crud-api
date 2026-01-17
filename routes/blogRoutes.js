const express = require('express');
const Blog = require('../models/Blog');

const router = express.Router();

// CREATE - POST /api/blogs
router.post('/blogs', async (req, res) => {
    try {
        const { title, body, author } = req.body;

        if (!title || !body) {
            return res.status(400).json({
                success: false,
                message: 'Title and body are required'
            });
        }

        const blog = new Blog({ title, body, author });
        const savedBlog = await blog.save();

        res.status(201).json({
            success: true,
            data: savedBlog
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create blog',
            error: error.message
        });
    }
});

// READ ALL - GET /api/blogs
router.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch blogs',
            error: error.message
        });
    }
});

// READ ONE - GET /api/blogs/:id
router.get('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        res.status(200).json({
            success: true,
            data: blog
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch blog',
            error: error.message
        });
    }
});

// UPDATE - PUT /api/blogs/:id
router.put('/blogs/:id', async (req, res) => {
    try {
        const { title, body, author } = req.body;

        if (!title || !body) {
            return res.status(400).json({
                success: false,
                message: 'Title and body are required'
            });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            { title, body, author },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        res.status(200).json({
            success: true,
            data: updatedBlog
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update blog',
            error: error.message
        });
    }
});

// DELETE - DELETE /api/blogs/:id
router.delete('/blogs/:id', async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);

        if (!deletedBlog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
            data: deletedBlog
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete blog',
            error: error.message
        });
    }
});

module.exports = router;
