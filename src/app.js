const express = require('express');
const multer = require('multer');
const app = express();                                          // ← yeh line ZAROORI hai
const { uploadFile } = require('./services/storage.service');
const Post = require('./models/post.model');
const cors = require('cors');
app.use(cors());
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post('/createpost', upload.single('image'), async (req, res) => {
    try {
        console.log("Step 1 - Request received");
        console.log("Body:", req.body);
        console.log("File:", req.file);

        if (!req.file) return res.status(400).json({ message: "No image uploaded" });

        console.log("Step 2 - Uploading to ImageKit...");
        const result = await uploadFile(req.file.buffer);
        console.log("Step 3 - ImageKit result:", result);

        console.log("Step 4 - Saving to MongoDB...");
        const post = await Post.create({
            caption: req.body.caption,
            image: result.url,
        });
        console.log("Step 5 - Post saved:", post);

        return res.status(201).json({
            message: "Post created successfully",
            post,
        });

    } catch (error) {
        console.error("ERROR:", error.message);
        return res.status(500).json({ 
            message: "Something went wrong", 
            error: error.message 
        });
    }
});
app.get('/getposts', async (req, res) => {
    try {
        const posts = await Post.find();
        return res.status(200).json({
            message: "Posts retrieved successfully",
            posts,
        });
    } catch (error) {
        console.error("ERROR:", error.message);
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});
module.exports = app;