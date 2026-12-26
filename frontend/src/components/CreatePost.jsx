
import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Avatar,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  Image,
  Send,
  Close,
} from "@mui/icons-material";

import axios from "axios";

function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!content.trim() && !image) return;

    setUploading(true);

    try {
      let imageUrl = "";

      if (image) {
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

      await onPostCreated(content, imageUrl);

      setContent("");
      setImage(null);
      setPreview("");
    } catch (error) {
      alert(
        error.response?.data?.error?.message ||
        error.message ||
        "Failed to create post."
      );
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview("");
  };

  return (
    <Box
      sx={{
        backgroundColor: "#111a2e",
        border: "1px solid #26334d",
        borderRadius: 3,
        padding: 3,
        mb: 3,
      }}
    >
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Create a Post
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>
        <Avatar sx={{ bgcolor: "#3478f6" }}>H</Avatar>

        <TextField
          fullWidth
          multiline
          minRows={3}
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              color: "white",
              backgroundColor: "#0b1120",
              borderRadius: 2,
            },
          }}
        />
      </Box>

      {preview && (
        <Box sx={{ position: "relative", mt: 2, width: "fit-content" }}>
          <Box
            component="img"
            src={preview}
            alt="Selected upload"
            sx={{
              width: "100%",
              maxWidth: 350,
              maxHeight: 250,
              objectFit: "cover",
              borderRadius: 2,
            }}
          />

          <Button
            onClick={removeImage}
            sx={{
              position: "absolute",
              top: 5,
              right: 5,
              minWidth: 0,
              bgcolor: "#111a2e",
              color: "white",
            }}
          >
            <Close />
          </Button>
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
          gap: 1,
        }}
      >
        <Button
          component="label"
          startIcon={<Image />}
          sx={{ color: "#8492aa" }}
          disabled={uploading}
        >
          Add Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />
        </Button>

        <Button
          variant="contained"
          endIcon={
            uploading ? <CircularProgress size={18} color="inherit" /> : <Send />
          }
          onClick={handleSubmit}
          disabled={uploading || (!content.trim() && !image)}
        >
          {uploading ? "Uploading..." : "Post"}
        </Button>
      </Box>
    </Box>
  );
}

export default CreatePost;
