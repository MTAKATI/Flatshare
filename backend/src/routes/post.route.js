import express from "express";
import {
    getPost, 
    getPosts, 
    getUserPosts, // Added here
    createPost,   // Unified to singular
    likePost, 
    deletePost
} from "../controllers/post.controller.js"; // Explicit extension
import { protectRoute } from "../middleware/auth.middleware.js"; // Explicit extension
import upload from "../middleware/upload.middleware.js"; // Explicit extension

const router = express.Router();

// Public routes
router.get("/", getPosts);
router.get("/:postId", getPost);
router.get("/user/:username", getUserPosts); // Fixed parameter syntax with ':'

// Protected routes
router.post("/", protectRoute, upload.single("image"), createPost); // Map to singular
router.post("/:postId/like", protectRoute, likePost);
router.delete("/:postId", protectRoute, deletePost);

export default router;