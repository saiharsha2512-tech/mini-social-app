import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import {
  AddPhotoAlternateRounded,
  CloseRounded,
  ImageRounded,
  SendRounded,
} from "@mui/icons-material";
import axios from "axios";
import { designTokens } from "../theme";

function formatFileSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [statusLabel, setStatusLabel] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, GIF, or WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setError("");
    if (preview) URL.revokeObjectURL(preview);
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview("");
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async () => {
    if (!content.trim() && !image) {
      setError("Write something or attach an image to share a post.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      let imageUrl = "";

      if (image) {
        setStatusLabel("Uploading...");
        const formData = new FormData();

        formData.append("file", image);
        formData.append(
          "upload_preset",
          import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
        );

        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

        const response = await axios.post(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          formData
        );

        imageUrl = response.data.secure_url;
      }

      setStatusLabel("Posting...");
      await onPostCreated(content, imageUrl);

      setContent("");
      if (preview) URL.revokeObjectURL(preview);
      setImage(null);
      setPreview("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(
        err.response?.data?.error?.message ||
          err.message ||
          "Failed to create post. Please try again."
      );
    } finally {
      setUploading(false);
      setStatusLabel("");
    }
  };

  const canPost = !uploading && (Boolean(content.trim()) || Boolean(image));

  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: designTokens.surface,
        border: `1px solid ${designTokens.border}`,
        borderRadius: "16px",
        p: { xs: 2, sm: 2.75 },
        mb: 3,
        boxShadow: designTokens.cardShadow,
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        "&:focus-within": {
          borderColor: designTokens.borderAccent,
          boxShadow: designTokens.cardShadowHover,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="subtitle1" sx={{ color: designTokens.textPrimary }}>
          Create a post
        </Typography>
        {content.length > 0 && (
          <Typography variant="caption" sx={{ color: "#64748B" }}>
            {content.length} chars
          </Typography>
        )}
      </Box>

      {error && (
        <Alert
          severity="error"
          onClose={() => setError("")}
          sx={{ mb: 2, py: 0.25 }}
        >
          {error}
        </Alert>
      )}

      <Box sx={{ display: "flex", gap: { xs: 1.5, sm: 2 }, alignItems: "flex-start" }}>
        <Avatar
          sx={{
            background: designTokens.gradientPrimary,
            width: { xs: 38, sm: 42 },
            height: { xs: 38, sm: 42 },
            fontWeight: 700,
            fontSize: "0.95rem",
            flexShrink: 0,
            mt: 0.25,
          }}
        >
          H
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            maxRows={8}
            placeholder="Share an update, idea, or moment with your community..."
            value={content}
            disabled={uploading}
            onChange={(e) => {
              setContent(e.target.value);
              if (error) setError("");
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: designTokens.inputBg,
                borderRadius: "12px",
                fontSize: { xs: "0.92rem", sm: "0.96rem" },
                lineHeight: 1.6,
                p: 1.75,
              },
            }}
          />

          {/* Image Preview */}
          {preview && (
            <Box
              sx={{
                position: "relative",
                mt: 2,
                borderRadius: "14px",
                overflow: "hidden",
                border: `1px solid ${designTokens.border}`,
                backgroundColor: designTokens.bg,
              }}
            >
              <Box
                component="img"
                src={preview}
                alt="Selected upload"
                sx={{
                  display: "block",
                  width: "100%",
                  maxHeight: 320,
                  objectFit: "contain",
                  backgroundColor: designTokens.bg,
                }}
              />

              <IconButton
                onClick={removeImage}
                disabled={uploading}
                aria-label="Remove selected image"
                size="small"
                sx={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  backgroundColor: "rgba(11, 16, 32, 0.82)",
                  backdropFilter: "blur(8px)",
                  border: `1px solid ${designTokens.borderStrong}`,
                  color: designTokens.textPrimary,
                  "&:hover": {
                    backgroundColor: "rgba(244, 63, 94, 0.9)",
                    borderColor: "transparent",
                  },
                }}
              >
                <CloseRounded fontSize="small" />
              </IconButton>

              {image && (
                <Chip
                  icon={<ImageRounded sx={{ fontSize: 15, color: "#93C5FD !important" }} />}
                  label={`${image.name} · ${formatFileSize(image.size)}`}
                  size="small"
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    maxWidth: "calc(100% - 20px)",
                    backgroundColor: "rgba(11, 16, 32, 0.82)",
                    backdropFilter: "blur(8px)",
                    border: `1px solid ${designTokens.border}`,
                    color: designTokens.textPrimary,
                    fontSize: "0.72rem",
                  }}
                />
              )}
            </Box>
          )}
        </Box>
      </Box>

      {/* Bottom Action Bar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2.25,
          pt: 1.75,
          borderTop: `1px solid ${designTokens.border}`,
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Button
            component="label"
            startIcon={<AddPhotoAlternateRounded sx={{ fontSize: 20 }} />}
            disabled={uploading}
            sx={{
              color: preview ? designTokens.primaryLight : designTokens.textMuted,
              backgroundColor: preview
                ? "rgba(37, 99, 235, 0.12)"
                : "rgba(148, 163, 184, 0.08)",
              border: `1px solid ${
                preview ? "rgba(59, 130, 246, 0.3)" : designTokens.border
              }`,
              px: 1.75,
              py: 0.75,
              fontSize: "0.85rem",
              minHeight: 38,
              "&:hover": {
                color: designTokens.textPrimary,
                backgroundColor: "rgba(37, 99, 235, 0.16)",
                borderColor: "rgba(96, 165, 250, 0.35)",
              },
            }}
          >
            {preview ? "Change Photo" : "Add Photo"}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </Button>

          <Typography
            variant="caption"
            sx={{
              color: "#64748B",
              display: { xs: "none", sm: "inline" },
            }}
          >
            JPG, PNG, WebP · Max 5 MB
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          endIcon={
            uploading ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <SendRounded sx={{ fontSize: 17 }} />
            )
          }
          onClick={handleSubmit}
          disabled={!canPost}
          sx={{
            px: { xs: 2.5, sm: 3 },
            py: 0.85,
            minHeight: 40,
            fontSize: "0.875rem",
          }}
        >
          {uploading ? statusLabel || "Uploading..." : "Post"}
        </Button>
      </Box>
    </Paper>
  );
}

export default CreatePost;
