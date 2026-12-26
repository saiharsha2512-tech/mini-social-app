import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Paper,
  Skeleton,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  AutoAwesomeRounded,
  BookmarkBorderRounded,
  ChatBubbleRounded,
  DynamicFeedRounded,
  FavoriteRounded,
  ForumOutlined,
  RefreshRounded,
  TrendingUpRounded,
} from "@mui/icons-material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import API from "../services/api";
import { designTokens, getAvatarGradient } from "../theme";

function PostSkeleton() {
  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: designTokens.surface,
        border: `1px solid ${designTokens.border}`,
        borderRadius: "16px",
        p: { xs: 2, sm: 2.75 },
        mb: 2.5,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
        <Skeleton
          variant="circular"
          width={44}
          height={44}
          sx={{ bgcolor: "rgba(148, 163, 184, 0.12)" }}
        />
        <Box sx={{ flex: 1 }}>
          <Skeleton
            variant="text"
            width="32%"
            height={22}
            sx={{ bgcolor: "rgba(148, 163, 184, 0.12)" }}
          />
          <Skeleton
            variant="text"
            width="20%"
            height={16}
            sx={{ bgcolor: "rgba(148, 163, 184, 0.08)" }}
          />
        </Box>
      </Box>
      <Skeleton
        variant="text"
        width="95%"
        sx={{ bgcolor: "rgba(148, 163, 184, 0.1)" }}
      />
      <Skeleton
        variant="text"
        width="78%"
        sx={{ bgcolor: "rgba(148, 163, 184, 0.1)", mb: 2 }}
      />
      <Skeleton
        variant="rounded"
        width="100%"
        height={220}
        sx={{ bgcolor: "rgba(148, 163, 184, 0.08)", borderRadius: "12px" }}
      />
    </Paper>
  );
}

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [activeNav, setActiveNav] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchPosts = async () => {
    try {
      const response = await API.get("/posts");
      setPosts(response.data.posts);
      setError("");
    } catch {
      setError("Unable to load posts. Please check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadInitialPosts = async () => {
      try {
        const response = await API.get("/posts");
        if (active) {
          setPosts(response.data.posts);
          setError("");
        }
      } catch {
        if (active) {
          setError("Unable to load posts. Please check your backend connection.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadInitialPosts();

    return () => {
      active = false;
    };
  }, []);

  const handleCreatePost = async (content, imageUrl) => {
    try {
      await API.post("/posts", { content, imageUrl });
      await fetchPosts();
    } catch (err) {
      throw new Error(
        err.response?.data?.message || "Failed to create post.",
        { cause: err }
      );
    }
  };

  const handleLike = async (postId) => {
    try {
      await API.put(`/posts/${postId}/like`);
      await fetchPosts();
    } catch {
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

  const handleSidebarSelect = (itemId) => {
    setActiveNav(itemId);
    if (itemId === "all" || itemId === "foryou" || itemId === "likes") {
      setFilter(itemId);
    }
  };

  const handleTabChange = (e, value) => {
    setFilter(value);
    if (value === "all" || value === "foryou" || value === "likes") {
      setActiveNav(value);
    } else {
      setActiveNav("all");
    }
  };

  const stats = useMemo(() => {
    const totalLikes = posts.reduce(
      (sum, post) => sum + (post.likes?.length || 0),
      0
    );
    const totalComments = posts.reduce(
      (sum, post) => sum + (post.comments?.length || 0),
      0
    );
    return {
      posts: posts.length,
      likes: totalLikes,
      comments: totalComments,
    };
  }, [posts]);

  const topContributors = useMemo(() => {
    const counts = new Map();
    posts.forEach((post) => {
      const name = post.username || "User";
      counts.set(name, (counts.get(name) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([username, count]) => ({ username, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matching = query
      ? posts.filter(
          (post) =>
            post.username?.toLowerCase().includes(query) ||
            post.content?.toLowerCase().includes(query)
        )
      : posts;

    return [...matching].sort((a, b) => {
      if (filter === "likes") {
        return (b.likes?.length || 0) - (a.likes?.length || 0);
      }

      if (filter === "comments") {
        return (b.comments?.length || 0) - (a.comments?.length || 0);
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [posts, filter, searchQuery]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: designTokens.bg,
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37, 99, 235, 0.12), transparent)",
        overflowX: "clip",
      }}
    >
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <Box
        sx={{
          display: "flex",
          maxWidth: 1440,
          mx: "auto",
          width: "100%",
        }}
      >
        <Sidebar
          activeItem={activeNav}
          onSelectItem={handleSidebarSelect}
          stats={stats}
        />

        {/* Main Feed Column */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            px: { xs: 1.5, sm: 3, md: 4 },
            pt: { xs: 2.5, sm: 3.5 },
            pb: { xs: 11, md: 6 },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 680 }}>
            {/* Page Header */}
            <Box
              sx={{
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1.5,
                mb: 3,
              }}
            >
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "1.45rem", sm: "1.8rem" },
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Community Feed
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: designTokens.textMuted, mt: 0.5 }}
                >
                  Discover updates, share moments, and join the conversation.
                </Typography>
              </Box>

              <Chip
                icon={
                  <TrendingUpRounded
                    sx={{ fontSize: 16, color: "#60A5FA !important" }}
                  />
                }
                label={`${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
                size="small"
                sx={{
                  backgroundColor: "rgba(37, 99, 235, 0.12)",
                  border: "1px solid rgba(59, 130, 246, 0.25)",
                  color: "#BFDBFE",
                  fontWeight: 600,
                  px: 0.5,
                }}
              />
            </Box>

            {/* Saved Posts View */}
            {activeNav === "saved" ? (
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: designTokens.surface,
                  border: `1px solid ${designTokens.border}`,
                  borderRadius: "16px",
                  p: { xs: 4, sm: 6 },
                  textAlign: "center",
                  boxShadow: designTokens.cardShadow,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: "16px",
                    backgroundColor: "rgba(139, 92, 246, 0.14)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  <BookmarkBorderRounded
                    sx={{ fontSize: 28, color: "#A78BFA" }}
                  />
                </Box>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  No saved posts yet
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: designTokens.textMuted,
                    maxWidth: 360,
                    mx: "auto",
                    mb: 3,
                  }}
                >
                  Bookmarking is coming soon. Head back to the main feed to
                  explore and interact with community posts.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleSidebarSelect("all")}
                >
                  Back to Home Feed
                </Button>
              </Paper>
            ) : (
              <>
                <CreatePost onPostCreated={handleCreatePost} />

                {/* Filter Tabs */}
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: designTokens.surface,
                    border: `1px solid ${designTokens.border}`,
                    borderRadius: "14px",
                    p: 0.75,
                    mb: 3,
                  }}
                >
                  <Tabs
                    value={filter}
                    onChange={handleTabChange}
                    variant="scrollable"
                    scrollButtons={false}
                    allowScrollButtonsMobile
                    sx={{
                      minHeight: 42,
                      "& .MuiTabs-scroller": {
                        overflowX: "auto !important",
                      },
                      "& .MuiTabs-flexContainer": {
                        gap: 0.5,
                      },
                      "& .MuiTabs-indicator": {
                        display: "none",
                      },
                      "& .MuiTab-root": {
                        minHeight: 40,
                        minWidth: "auto",
                        px: { xs: 1.5, sm: 2 },
                        py: 0.75,
                        borderRadius: "10px",
                        color: designTokens.textMuted,
                        fontSize: { xs: "0.78rem", sm: "0.84rem" },
                        fontWeight: 600,
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          color: designTokens.textPrimary,
                          backgroundColor: "rgba(148, 163, 184, 0.08)",
                        },
                      },
                      "& .Mui-selected": {
                        color: "#FFFFFF !important",
                        background:
                          "linear-gradient(135deg, rgba(37, 99, 235, 0.9) 0%, rgba(79, 70, 229, 0.9) 100%)",
                        boxShadow: "0 4px 12px rgba(37, 99, 235, 0.28)",
                      },
                    }}
                  >
                    <Tab
                      icon={<DynamicFeedRounded sx={{ fontSize: 17 }} />}
                      iconPosition="start"
                      label="All Posts"
                      value="all"
                    />
                    <Tab
                      icon={<AutoAwesomeRounded sx={{ fontSize: 17 }} />}
                      iconPosition="start"
                      label="For You"
                      value="foryou"
                    />
                    <Tab
                      icon={<FavoriteRounded sx={{ fontSize: 16 }} />}
                      iconPosition="start"
                      label="Most Liked"
                      value="likes"
                    />
                    <Tab
                      icon={<ChatBubbleRounded sx={{ fontSize: 15 }} />}
                      iconPosition="start"
                      label="Most Commented"
                      value="comments"
                    />
                  </Tabs>
                </Paper>

                {/* Active Search Indicator */}
                {searchQuery.trim() && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2,
                      px: 0.5,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: designTokens.textMuted }}
                    >
                      Showing {filteredPosts.length}{" "}
                      {filteredPosts.length === 1 ? "result" : "results"} for{" "}
                      <Box
                        component="span"
                        sx={{ color: designTokens.textPrimary, fontWeight: 600 }}
                      >
                        &ldquo;{searchQuery.trim()}&rdquo;
                      </Box>
                    </Typography>
                    <Button
                      size="small"
                      onClick={() => setSearchQuery("")}
                      sx={{ color: designTokens.primaryLight, fontSize: "0.8rem" }}
                    >
                      Clear
                    </Button>
                  </Box>
                )}

                {/* Feed States */}
                {loading ? (
                  <>
                    <PostSkeleton />
                    <PostSkeleton />
                  </>
                ) : error ? (
                  <Alert
                    severity="error"
                    action={
                      <Button
                        color="inherit"
                        size="small"
                        startIcon={<RefreshRounded />}
                        onClick={() => {
                          setLoading(true);
                          fetchPosts();
                        }}
                      >
                        Retry
                      </Button>
                    }
                    sx={{ mb: 2 }}
                  >
                    {error}
                  </Alert>
                ) : filteredPosts.length === 0 ? (
                  <Paper
                    elevation={0}
                    sx={{
                      backgroundColor: designTokens.surface,
                      border: `1px solid ${designTokens.border}`,
                      borderRadius: "16px",
                      p: { xs: 4, sm: 5 },
                      textAlign: "center",
                    }}
                  >
                    <ForumOutlined
                      sx={{ fontSize: 40, color: "#64748B", mb: 1.5 }}
                    />
                    <Typography variant="h6" sx={{ mb: 0.75 }}>
                      {searchQuery.trim()
                        ? "No matching posts found"
                        : "No posts yet"}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: designTokens.textMuted }}
                    >
                      {searchQuery.trim()
                        ? "Try a different keyword or clear your search filter."
                        : "Be the first to share something with the community!"}
                    </Typography>
                  </Paper>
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
              </>
            )}
          </Box>
        </Box>

        {/* Right Insights Rail (Desktop lg+) */}
        <Box
          component="aside"
          sx={{
            display: { xs: "none", lg: "flex" },
            flexDirection: "column",
            gap: 2.5,
            width: 296,
            minWidth: 296,
            position: "sticky",
            top: 68,
            height: "calc(100vh - 68px)",
            py: 3.5,
            pr: 3,
            overflowY: "auto",
          }}
        >
          {/* Community Pulse */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: "16px",
              backgroundColor: designTokens.surface,
              border: `1px solid ${designTokens.border}`,
              boxShadow: designTokens.cardShadow,
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{ color: designTokens.textPrimary, mb: 2 }}
            >
              Community Pulse
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                {
                  label: "Total Posts",
                  value: stats.posts,
                  color: designTokens.textPrimary,
                },
                {
                  label: "Total Likes",
                  value: stats.likes,
                  color: "#FDA4AF",
                },
                {
                  label: "Total Comments",
                  value: stats.comments,
                  color: designTokens.primaryLight,
                },
              ].map((row) => (
                <Box
                  key={row.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 1.75,
                    py: 1.15,
                    borderRadius: "12px",
                    backgroundColor: designTokens.inputBg,
                    border: `1px solid ${designTokens.border}`,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: designTokens.textMuted }}
                  >
                    {row.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: row.color,
                    }}
                  >
                    {row.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* Active Contributors (Real Data from Posts) */}
          {topContributors.length > 0 && (
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: "16px",
                backgroundColor: designTokens.surface,
                border: `1px solid ${designTokens.border}`,
                boxShadow: designTokens.cardShadow,
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ color: designTokens.textPrimary, mb: 2 }}
              >
                Active Contributors
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {topContributors.map((contributor) => (
                  <Box
                    key={contributor.username}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.25,
                      cursor: "pointer",
                      p: 0.75,
                      mx: -0.75,
                      borderRadius: "10px",
                      transition: "background-color 0.2s ease",
                      "&:hover": {
                        backgroundColor: designTokens.surfaceHover,
                      },
                    }}
                    onClick={() => setSearchQuery(contributor.username)}
                  >
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        background: getAvatarGradient(contributor.username),
                        fontSize: "0.82rem",
                        fontWeight: 700,
                      }}
                    >
                      {contributor.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography
                        variant="body2"
                        noWrap
                        sx={{
                          fontWeight: 600,
                          color: designTokens.textPrimary,
                        }}
                      >
                        {contributor.username}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: designTokens.textMuted }}
                      >
                        {contributor.count}{" "}
                        {contributor.count === 1 ? "post" : "posts"}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;
