import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import {
  ArrowForwardRounded,
  DynamicFeedRounded,
  EmailOutlined,
  ForumRounded,
  HubRounded,
  LockOutlined,
  PersonOutlineRounded,
  PhotoLibraryRounded,
  VisibilityOffOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { designTokens } from "../theme";

const highlights = [
  {
    icon: DynamicFeedRounded,
    title: "Curated social feed",
    desc: "Switch effortlessly between newest, most liked, and most commented posts.",
  },
  {
    icon: PhotoLibraryRounded,
    title: "Cloud image uploads",
    desc: "Fast, reliable photo sharing with clean previews and responsive display.",
  },
  {
    icon: ForumRounded,
    title: "Instant engagement",
    desc: "Like posts and contribute to discussions from any device.",
  },
];

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/signup", formData);

      localStorage.setItem("token", response.data.token);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
        backgroundColor: designTokens.bg,
        overflowX: "clip",
      }}
    >
      {/* Left Brand Showcase Panel (Desktop) */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: { md: 6, lg: 8 },
          position: "relative",
          overflow: "hidden",
          borderRight: `1px solid ${designTokens.border}`,
          background:
            "radial-gradient(circle at 20% 25%, rgba(139, 92, 246, 0.2), transparent 48%), radial-gradient(circle at 80% 78%, rgba(37, 99, 235, 0.22), transparent 46%), #0D1426",
        }}
      >
        {/* Subtle decorative grid */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Brand */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: "12px",
              background: designTokens.gradientPrimary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 20px rgba(37, 99, 235, 0.35)",
            }}
          >
            <HubRounded sx={{ color: "#FFFFFF", fontSize: 24 }} />
          </Box>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "1.45rem",
              letterSpacing: "-0.03em",
              color: designTokens.textPrimary,
            }}
          >
            SocialHub
          </Typography>
        </Box>

        {/* Hero Copy & Highlights */}
        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 460 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { md: "2.35rem", lg: "2.75rem" },
              lineHeight: 1.15,
              letterSpacing: "-0.035em",
              color: designTokens.textPrimary,
              mb: 2,
            }}
          >
            Build your voice.{" "}
            <Box
              component="span"
              sx={{
                background: designTokens.gradientPrimary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Join SocialHub.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: designTokens.textMuted,
              fontSize: "1.02rem",
              lineHeight: 1.65,
              mb: 4,
            }}
          >
            Create your account in seconds and start connecting with a vibrant,
            thoughtful community.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <Box
                  key={item.title}
                  sx={{ display: "flex", alignItems: "flex-start", gap: 1.75 }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "11px",
                      backgroundColor: "rgba(139, 92, 246, 0.14)",
                      border: "1px solid rgba(139, 92, 246, 0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ color: "#A78BFA", fontSize: 20 }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        color: designTokens.textPrimary,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: designTokens.textMuted, mt: 0.25 }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Footer note */}
        <Typography
          variant="caption"
          sx={{ color: "#64748B", position: "relative", zIndex: 1 }}
        >
          SocialHub · Built with React, MUI &amp; Node.js
        </Typography>
      </Box>

      {/* Right Auth Form Panel */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 2, sm: 4 },
          background: {
            xs: "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(139, 92, 246, 0.16), transparent), #0B1020",
            md: designTokens.bg,
          },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 440,
            p: { xs: 3, sm: 4.5 },
            backgroundColor: designTokens.surface,
            border: `1px solid ${designTokens.border}`,
            borderRadius: "20px",
            boxShadow: "0 16px 48px rgba(2, 6, 23, 0.45)",
          }}
        >
          {/* Mobile Brand Header */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1.25,
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: designTokens.gradientPrimary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <HubRounded sx={{ color: "#FFFFFF", fontSize: 20 }} />
            </Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "1.25rem",
                letterSpacing: "-0.025em",
                color: designTokens.textPrimary,
              }}
            >
              SocialHub
            </Typography>
          </Box>

          <Typography
            variant="h4"
            sx={{ fontSize: { xs: "1.55rem", sm: "1.75rem" }, fontWeight: 800 }}
          >
            Create account
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: designTokens.textMuted, mt: 0.75, mb: 3 }}
          >
            Join our community and start sharing your moments.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5 }}>
              {error}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              fullWidth
              required
              name="username"
              label="Username"
              placeholder="Choose a display name"
              value={formData.username}
              onChange={handleChange}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineRounded
                        sx={{ color: "#64748B", fontSize: 20 }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              fullWidth
              required
              name="email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlined sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              fullWidth
              required
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              helperText="Use at least 6 characters"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        edge="end"
                        size="small"
                        sx={{ color: designTokens.textMuted }}
                      >
                        {showPassword ? (
                          <VisibilityOffOutlined fontSize="small" />
                        ) : (
                          <VisibilityOutlined fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
                formHelperText: {
                  sx: { color: "#64748B", ml: 0.5 },
                },
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
              endIcon={
                loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <ArrowForwardRounded sx={{ fontSize: 19 }} />
                )
              }
              sx={{
                mt: 1,
                py: 1.4,
                minHeight: 48,
                fontSize: "0.95rem",
              }}
            >
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </Box>

          <Typography
            variant="body2"
            textAlign="center"
            sx={{ mt: 3, color: designTokens.textMuted }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: designTokens.primaryLight,
                fontWeight: 600,
              }}
            >
              Sign in
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default Register;
