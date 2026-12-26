
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
} from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import API from "../services/api";

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchPosts = async () => {
    try {
      const response = await API.get("/posts");
      setPosts(response.data.posts);
      setError("");
    } catch (err) {
      setError("Unable to load posts. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (content, imageUrl) => {
    try {
      await API.post("/posts", { content, imageUrl });
      await fetchPosts();
    } catch (err) {
      throw new Error(
        err.response?.data?.message || "Failed to create post."
      );
    }
  };

  const handleLike = async (postId) => {
    try {
      await API.put(`/posts/${postId}/like`);
      await fetchPosts();
    } catch (err) {
      alert("Unable to like post. Please login again.");
    }
  };

  const handleComment = async (postId, text) => {
    if (!text.trim()) return;

    try {
      await API.post(`/posts/${postId}/comment`, { text });
      await fetchPosts();
    } catch (err) {
      alert("Unable to add comment. Please login again.");
      throw err;
    }
  };

  const filteredPosts = [...posts].sort((a, b) => {
    if (filter === "likes") {
      return (b.likes?.length || 0) - (a.likes?.length || 0);
    }

    if (filter === "comments") {
      return (b.comments?.length || 0) - (a.comments?.length || 0);
    }

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#0b1120" }}>
      <Navbar />

      <Box sx={{ display: "flex" }}>
        <Sidebar />

        <Box sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 }, maxWidth: 1000 }}>
          <Typography variant="h4" fontWeight="bold" mb={1}>
            Welcome to SocialHub 👋
          </Typography>

          <Typography sx={{ color: "#8492aa", mb: 3 }}>
            Connect, share and interact with your community.
          </Typography>

          <CreatePost onPostCreated={handleCreatePost} />

          <Box sx={{ borderBottom: "1px solid #26334d", mb: 3 }}>
            <Tabs
              value={filter}
              onChange={(e, value) => setFilter(value)}
              variant="scrollable"
              scrollButtons={false}
              allowScrollButtonsMobile
              sx={{
                minHeight: { xs: 48, sm: 52 },

                "& .MuiTabs-scroller": {
                  overflowX: "auto !important",
                },

                "& .MuiTabs-flexContainer": {
                  gap: { xs: 0, sm: 1 },
                },

                "& .MuiTab-root": {
                  color: "#8492aa",
                  textTransform: "none",
                  fontSize: { xs: "12px", sm: "14px" },
                  minWidth: { xs: "auto", sm: 110 },
                  padding: { xs: "10px 12px", sm: "12px 16px" },
                  whiteSpace: "nowrap",
                },

                "& .Mui-selected": {
                  color: "#4f8cff",
                },

                "& .MuiTabs-indicator": {
                  backgroundColor: "#4f8cff",
                },
              }}
            >
              <Tab label="All Posts" value="all" />
              <Tab label="For You" value="foryou" />
              <Tab label="Most Liked" value="likes" />
              <Tab label="Most Commented" value="comments" />
            </Tabs>
          </Box>

          {loading ? (
            <CircularProgress />
          ) : error ? (
            <Alert severity="error">{error}</Alert>
          ) : filteredPosts.length === 0 ? (
            <Typography color="#8492aa">
              No posts yet. Be the first to share something!
            </Typography>
          ) : (
            filteredPosts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;
