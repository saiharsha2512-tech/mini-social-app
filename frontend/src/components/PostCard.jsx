
import { useState } from "react";

import {
  Avatar,
  Box,
  Typography,
  Button,
  TextField,
  Divider,
  CircularProgress,
} from "@mui/material";

import {
  FavoriteBorder,
  Favorite,
  ChatBubbleOutlineRounded,
  Send,
} from "@mui/icons-material";

function PostCard({ post, onLike, onComment }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [sending, setSending] = useState(false);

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
    <Box
      sx={{
        backgroundColor: "#111a2e",
        border: "1px solid #26334d",
        borderRadius: { xs: 2.5, md: 3 },
        p: { xs: 2, sm: 2.5, md: 3 },
        mb: 2.5,
        width: "100%",
        overflow: "hidden",
        transition: "border-color 0.2s ease",
        "&:hover": {
          borderColor: "#354b70",
        },
      }}
    >
      {/* User information */}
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
            bgcolor: "#3478f6",
            width: 48,
            height: 48,
            fontWeight: "bold",
          }}
        >
          {post.username?.charAt(0)?.toUpperCase() || "U"}
        </Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            fontWeight="bold"
            fontSize={16}
            sx={{ overflowWrap: "anywhere" }}
          >
            {post.username}
          </Typography>

          <Typography
            variant="caption"
            sx={{ color: "#8492aa" }}
          >
            {new Date(post.createdAt).toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {/* Post content */}
      {post.content && (
        <Typography
          sx={{
            mt: 2,
            mb: 2,
            color: "#e5eaf4",
            fontSize: { xs: 14, sm: 15 },
            lineHeight: 1.7,
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
          }}
        >
          {post.content}
        </Typography>
      )}

      {/* Post image */}
      {post.imageUrl && (
        <Box
          component="img"
          src={post.imageUrl}
          alt="Post"
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            maxHeight: { xs: 350, sm: 450, md: 500 },
            objectFit: "contain",
            backgroundColor: "#0b1120",
            borderRadius: 2,
            mt: 1,
          }}
        />
      )}

      {/* Like and comment actions */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 2 },
          mt: 2,
        }}
      >
        <Button
          startIcon={
            post.likedByMe
              ? <Favorite color="error" />
              : <FavoriteBorder />
          }
          onClick={() => onLike(post._id)}
          sx={{
            color: "#d5deef",
            textTransform: "none",
            fontSize: 13,
            px: 1,
            "&:hover": {
              backgroundColor: "#1d2b45",
            },
          }}
        >
          {post.likes?.length || 0} Likes
        </Button>

        <Button
          startIcon={<ChatBubbleOutlineRounded />}
          onClick={() => setShowComments(!showComments)}
          sx={{
            color: "#d5deef",
            textTransform: "none",
            fontSize: 13,
            px: 1,
            "&:hover": {
              backgroundColor: "#1d2b45",
            },
          }}
        >
          {post.comments?.length || 0} Comments
        </Button>
      </Box>

      {/* Comment section */}
      {showComments && (
        <Box sx={{ mt: 2 }}>
          <Divider sx={{ borderColor: "#26334d", mb: 2 }} />

          {(post.comments || []).map((comment, index) => (
            <Box
              key={comment._id || index}
              sx={{
                display: "flex",
                gap: 1.5,
                mb: 2,
                minWidth: 0,
              }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: "#263f68",
                  fontSize: 14,
                }}
              >
                {comment.username?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>

              <Box
                sx={{
                  backgroundColor: "#0b1120",
                  borderRadius: 2,
                  p: 1.5,
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography fontWeight="bold" fontSize={13}>
                  {comment.username}
                </Typography>

                <Typography
                  color="#d5deef"
                  fontSize={14}
                  sx={{
                    mt: 0.5,
                    overflowWrap: "anywhere",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {comment.text}
                </Typography>
              </Box>
            </Box>
          ))}

          {/* Add comment */}
          <Box
            sx={{
              display: "flex",
              gap: 1,
              mt: 2,
              alignItems: "flex-start",
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleCommentSubmit();
                }
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "white",
                  backgroundColor: "#0b1120",
                  borderRadius: 2,
                  fontSize: 14,
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#26334d",
                },
              }}
            />

            <Button
              variant="contained"
              disabled={!commentText.trim() || sending}
              onClick={handleCommentSubmit}
              sx={{
                minWidth: 44,
                height: 40,
                px: 1,
              }}
            >
              {sending ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <Send fontSize="small" />
              )}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default PostCard;
