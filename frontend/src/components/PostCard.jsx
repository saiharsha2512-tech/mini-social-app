import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Collapse,
  Divider,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  ChatBubbleOutlineRounded,
  ChatBubbleRounded,
  FavoriteBorderRounded,
  FavoriteRounded,
  SendRounded,
} from "@mui/icons-material";
import {
  designTokens,
  formatRelativeTime,
  getAvatarGradient,
} from "../theme";

function PostCard({ post, onLike, onComment }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [sending, setSending] = useState(false);

  const likesCount = post.likes?.length || 0;
  const commentsCount = post.comments?.length || 0;
  const fullTimestamp = post.createdAt
    ? new Date(post.createdAt).toLocaleString()
    : "";

  const handleCommentSubmit = async () => {
    if (!commentText.trim() || sending) return;

    setSending(true);
    try {
      await onComment(post._id, commentText);
      setCommentText("");
    } catch (error) {
      console.error("Comment submission failed:", error);
    } finally {
      setSending(false);
    }
  };

  return (
    <Paper
      component="article"
      elevation={0}
      sx={{
        backgroundColor: designTokens.surface,
        border: `1px solid ${designTokens.border}`,
        borderRadius: "16px",
        p: { xs: 2, sm: 2.75 },
        mb: 2.5,
        width: "100%",
        overflow: "hidden",
        boxShadow: designTokens.cardShadow,
        transition:
          "border-color 0.22s ease, box-shadow 0.22s ease, transform 0.22s ease",
        "&:hover": {
          borderColor: "rgba(96, 165, 250, 0.3)",
          boxShadow: designTokens.cardShadowHover,
        },
      }}
    >
      {/* Author Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          minWidth: 0,
        }}
      >
        <Avatar
          sx={{
            background: getAvatarGradient(post.username),
            width: { xs: 40, sm: 44 },
            height: { xs: 40, sm: 44 },
            fontWeight: 700,
            fontSize: "1rem",
            flexShrink: 0,
            border: "1.5px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          {post.username?.charAt(0)?.toUpperCase() || "U"}
        </Avatar>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.95rem", sm: "1rem" },
              color: designTokens.textPrimary,
              lineHeight: 1.3,
              overflowWrap: "anywhere",
            }}
          >
            {post.username}
          </Typography>

          <Tooltip title={fullTimestamp} placement="bottom-start">
            <Typography
              variant="caption"
              sx={{
                color: designTokens.textMuted,
                fontSize: "0.78rem",
                display: "inline-block",
                cursor: "default",
              }}
            >
              {formatRelativeTime(post.createdAt)}
            </Typography>
          </Tooltip>
        </Box>
      </Box>

      {/* Post Content */}
      {post.content && (
        <Typography
          sx={{
            mt: 2,
            mb: post.imageUrl ? 2 : 1.5,
            color: "#E2E8F0",
            fontSize: { xs: "0.93rem", sm: "0.96rem" },
            lineHeight: 1.68,
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
          }}
        >
          {post.content}
        </Typography>
      )}

      {/* Post Image */}
      {post.imageUrl && (
        <Box
          sx={{
            mt: post.content ? 0 : 2,
            borderRadius: "14px",
            overflow: "hidden",
            backgroundColor: designTokens.bg,
            border: `1px solid ${designTokens.border}`,
          }}
        >
          <Box
            component="img"
            src={post.imageUrl}
            alt="Post attachment"
            loading="lazy"
            sx={{
              display: "block",
              width: "100%",
              maxHeight: { xs: 360, sm: 460, md: 520 },
              objectFit: "contain",
              backgroundColor: designTokens.bg,
            }}
          />
        </Box>
      )}

      {/* Engagement Actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mt: 2,
          pt: 1.5,
          borderTop: `1px solid ${designTokens.border}`,
        }}
      >
        <Button
          onClick={() => onLike(post._id)}
          startIcon={
            post.likedByMe ? (
              <FavoriteRounded sx={{ fontSize: 19, color: "#FB7185" }} />
            ) : (
              <FavoriteBorderRounded sx={{ fontSize: 19 }} />
            )
          }
          sx={{
            minHeight: 38,
            px: 1.75,
            borderRadius: "999px",
            fontSize: "0.84rem",
            fontWeight: 600,
            color: post.likedByMe ? "#FDA4AF" : designTokens.textMuted,
            backgroundColor: post.likedByMe
              ? "rgba(244, 63, 94, 0.14)"
              : "rgba(148, 163, 184, 0.06)",
            border: post.likedByMe
              ? "1px solid rgba(244, 63, 94, 0.3)"
              : "1px solid transparent",
            "&:hover": {
              backgroundColor: post.likedByMe
                ? "rgba(244, 63, 94, 0.2)"
                : "rgba(244, 63, 94, 0.1)",
              color: "#FDA4AF",
            },
          }}
        >
          {likesCount} {likesCount === 1 ? "Like" : "Likes"}
        </Button>

        <Button
          onClick={() => setShowComments((prev) => !prev)}
          startIcon={
            showComments ? (
              <ChatBubbleRounded
                sx={{ fontSize: 18, color: designTokens.primaryLight }}
              />
            ) : (
              <ChatBubbleOutlineRounded sx={{ fontSize: 18 }} />
            )
          }
          sx={{
            minHeight: 38,
            px: 1.75,
            borderRadius: "999px",
            fontSize: "0.84rem",
            fontWeight: 600,
            color: showComments
              ? designTokens.primaryLight
              : designTokens.textMuted,
            backgroundColor: showComments
              ? "rgba(37, 99, 235, 0.14)"
              : "rgba(148, 163, 184, 0.06)",
            border: showComments
              ? "1px solid rgba(59, 130, 246, 0.3)"
              : "1px solid transparent",
            "&:hover": {
              backgroundColor: "rgba(37, 99, 235, 0.14)",
              color: designTokens.primaryLight,
            },
          }}
        >
          {commentsCount} {commentsCount === 1 ? "Comment" : "Comments"}
        </Button>
      </Box>

      {/* Collapsible Comment Section */}
      <Collapse in={showComments} timeout={240} unmountOnExit>
        <Box sx={{ mt: 2 }}>
          <Divider sx={{ mb: 2 }} />

          {commentsCount === 0 ? (
            <Typography
              variant="body2"
              sx={{
                color: "#64748B",
                textAlign: "center",
                py: 1.5,
              }}
            >
              No comments yet. Start the conversation!
            </Typography>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                maxHeight: 340,
                overflowY: "auto",
                pr: 0.5,
              }}
            >
              {(post.comments || []).map((comment, index) => (
                <Box
                  key={comment._id || index}
                  sx={{
                    display: "flex",
                    gap: 1.25,
                    alignItems: "flex-start",
                    minWidth: 0,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      background: getAvatarGradient(comment.username),
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      flexShrink: 0,
                      mt: 0.25,
                    }}
                  >
                    {comment.username?.charAt(0)?.toUpperCase() || "U"}
                  </Avatar>

                  <Box
                    sx={{
                      backgroundColor: designTokens.inputBg,
                      border: `1px solid ${designTokens.border}`,
                      borderRadius: "12px",
                      px: 1.75,
                      py: 1.15,
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "0.82rem",
                          color: designTokens.textPrimary,
                        }}
                      >
                        {comment.username}
                      </Typography>
                      {comment.createdAt && (
                        <Typography
                          variant="caption"
                          sx={{ color: "#64748B", fontSize: "0.7rem" }}
                        >
                          {formatRelativeTime(comment.createdAt)}
                        </Typography>
                      )}
                    </Box>

                    <Typography
                      sx={{
                        mt: 0.35,
                        color: "#CBD5E1",
                        fontSize: "0.88rem",
                        lineHeight: 1.5,
                        overflowWrap: "anywhere",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {comment.text}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}

          {/* Add Comment Input */}
          <Box
            sx={{
              display: "flex",
              gap: 1,
              mt: 2,
              alignItems: "center",
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Write a comment..."
              value={commentText}
              disabled={sending}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleCommentSubmit();
                }
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "999px",
                  backgroundColor: designTokens.inputBg,
                  fontSize: "0.875rem",
                  px: 0.5,
                },
              }}
            />

            <Button
              variant="contained"
              color="primary"
              disabled={!commentText.trim() || sending}
              onClick={handleCommentSubmit}
              aria-label="Send comment"
              sx={{
                minWidth: 42,
                width: 42,
                height: 42,
                borderRadius: "50%",
                p: 0,
                flexShrink: 0,
              }}
            >
              {sending ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <SendRounded sx={{ fontSize: 18 }} />
              )}
            </Button>
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
}

export default PostCard;
