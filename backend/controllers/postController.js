
const Post = require("../models/Post");
const User = require("../models/User");

// CREATE POST
const createPost = async (req, res) => {
  try {
    const { content, imageUrl } = req.body;

    if (!content?.trim() && !imageUrl?.trim()) {
      return res.status(400).json({
        message: "Post must contain text or an image",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const post = await Post.create({
      user: user._id,
      username: user.username,
      content: content || "",
      imageUrl: imageUrl || "",
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL POSTS
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("user", "username email");

    const updatedPosts = posts.map((post) => {
      const postObject = post.toObject();

      postObject.likedByMe = post.likes.some(
        (like) =>
          like.userId?.toString() === req.user.id.toString()
      );

      return postObject;
    });

    res.status(200).json({
      count: updatedPosts.length,
      posts: updatedPosts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LIKE / UNLIKE POST
const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const alreadyLiked = post.likes.some(
      (like) => like.userId?.toString() === user._id.toString()
    );

    if (alreadyLiked) {
      post.likes = post.likes.filter(
        (like) => like.userId?.toString() !== user._id.toString()
      );
    } else {
      post.likes.push({
        username: user.username,
        userId: user._id,
      });
    }

    await post.save();

    res.status(200).json({
      message: alreadyLiked ? "Post unliked" : "Post liked",
      likes: post.likes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD COMMENT
const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    post.comments.push({
      username: user.username,
      userId: user._id,
      text: text.trim(),
    });

    await post.save();

    res.status(201).json({
      message: "Comment added successfully",
      comments: post.comments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPost,
  getPosts,
  toggleLike,
  addComment,
};
