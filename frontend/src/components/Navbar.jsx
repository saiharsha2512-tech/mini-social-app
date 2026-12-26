import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Collapse,
  IconButton,
  InputAdornment,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  CloseRounded,
  HubRounded,
  LogoutRounded,
  NotificationsNoneRounded,
  SearchRounded,
} from "@mui/icons-material";
import { designTokens } from "../theme";

function Navbar({ searchQuery = "", onSearchChange }) {
  const navigate = useNavigate();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleSearchInput = (e) => {
    if (onSearchChange) {
      onSearchChange(e.target.value);
    }
  };

  const handleClearSearch = () => {
    if (onSearchChange) {
      onSearchChange("");
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: designTokens.navbarBg,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: `1px solid ${designTokens.border}`,
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          maxWidth: 1440,
          width: "100%",
          mx: "auto",
          px: { xs: 1.5, sm: 2.5, md: 3 },
          minHeight: { xs: 60, sm: 68 },
          gap: { xs: 1, sm: 2 },
        }}
      >
        {/* Brand Logo */}
        <Box
          onClick={() => navigate("/")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/");
          }}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            cursor: "pointer",
            flexShrink: 0,
            userSelect: "none",
          }}
        >
          <Box
            sx={{
              width: { xs: 34, sm: 38 },
              height: { xs: 34, sm: 38 },
              borderRadius: "11px",
              background: designTokens.gradientPrimary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(37, 99, 235, 0.35)",
              transition: "transform 0.2s ease",
              "&:hover": { transform: "scale(1.04)" },
            }}
          >
            <HubRounded sx={{ color: "#FFFFFF", fontSize: { xs: 20, sm: 22 } }} />
          </Box>

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.15rem", sm: "1.35rem" },
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #E8EEFF 20%, #93C5FD 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              whiteSpace: "nowrap",
            }}
          >
            SocialHub
          </Typography>
        </Box>

        {/* Desktop / Tablet Search */}
        {onSearchChange && (
          <Box
            sx={{
              flex: 1,
              maxWidth: 420,
              display: { xs: "none", sm: "block" },
              mx: 2,
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search posts or people..."
              value={searchQuery}
              onChange={handleSearchInput}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRounded sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={handleClearSearch}
                        aria-label="Clear search"
                        sx={{ color: designTokens.textMuted, p: 0.4 }}
                      >
                        <CloseRounded fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "999px",
                  backgroundColor: "rgba(21, 29, 50, 0.9)",
                  fontSize: "0.875rem",
                  height: 40,
                },
              }}
            />
          </Box>
        )}

        {/* Right Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.75, sm: 1.25 },
            flexShrink: 0,
          }}
        >
          {/* Mobile Search Toggle */}
          {onSearchChange && (
            <Tooltip title="Search">
              <IconButton
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                sx={{
                  display: { xs: "inline-flex", sm: "none" },
                  color: mobileSearchOpen
                    ? designTokens.primaryLight
                    : designTokens.textMuted,
                  backgroundColor: mobileSearchOpen
                    ? "rgba(37, 99, 235, 0.14)"
                    : "rgba(21, 29, 50, 0.75)",
                  border: `1px solid ${designTokens.border}`,
                  width: 36,
                  height: 36,
                }}
              >
                {mobileSearchOpen ? (
                  <CloseRounded sx={{ fontSize: 19 }} />
                ) : (
                  <SearchRounded sx={{ fontSize: 19 }} />
                )}
              </IconButton>
            </Tooltip>
          )}

          {/* Notifications (tablet/desktop) */}
          <Tooltip title="Notifications">
            <IconButton
              aria-label="Notifications"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                color: designTokens.textMuted,
                backgroundColor: "rgba(21, 29, 50, 0.75)",
                border: `1px solid ${designTokens.border}`,
                width: 38,
                height: 38,
                position: "relative",
                transition: "all 0.2s ease",
                "&:hover": {
                  color: designTokens.textPrimary,
                  borderColor: designTokens.borderStrong,
                  backgroundColor: designTokens.surfaceHover,
                },
              }}
            >
              <NotificationsNoneRounded sx={{ fontSize: 20 }} />
              <Box
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 9,
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: designTokens.secondary,
                  boxShadow: "0 0 0 2px #151D32",
                }}
              />
            </IconButton>
          </Tooltip>

          {/* User Avatar */}
          <Avatar
            sx={{
              background: designTokens.gradientPrimary,
              width: { xs: 34, sm: 38 },
              height: { xs: 34, sm: 38 },
              fontSize: { xs: "0.875rem", sm: "0.95rem" },
              fontWeight: 700,
              border: "2px solid rgba(232, 238, 255, 0.14)",
              boxShadow: "0 2px 10px rgba(37, 99, 235, 0.28)",
            }}
          >
            H
          </Avatar>

          {/* Desktop Logout Button */}
          <Button
            variant="outlined"
            onClick={handleLogout}
            startIcon={<LogoutRounded sx={{ fontSize: 17 }} />}
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              color: designTokens.textPrimary,
              borderColor: designTokens.borderStrong,
              backgroundColor: "rgba(21, 29, 50, 0.6)",
              px: 2,
              py: 0.75,
              fontSize: "0.85rem",
              height: 38,
              whiteSpace: "nowrap",
              "&:hover": {
                borderColor: "rgba(244, 63, 94, 0.55)",
                backgroundColor: "rgba(244, 63, 94, 0.12)",
                color: "#FDA4AF",
              },
            }}
          >
            Logout
          </Button>

          {/* Mobile Compact Logout Icon */}
          <Tooltip title="Logout">
            <IconButton
              onClick={handleLogout}
              aria-label="Logout"
              sx={{
                display: { xs: "inline-flex", sm: "none" },
                color: designTokens.textMuted,
                backgroundColor: "rgba(21, 29, 50, 0.75)",
                border: `1px solid ${designTokens.border}`,
                width: 36,
                height: 36,
                "&:hover": {
                  color: "#FDA4AF",
                  borderColor: "rgba(244, 63, 94, 0.45)",
                  backgroundColor: "rgba(244, 63, 94, 0.12)",
                },
              }}
            >
              <LogoutRounded sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      {/* Expandable Mobile Search Row */}
      {onSearchChange && (
        <Collapse in={mobileSearchOpen} sx={{ display: { xs: "block", sm: "none" } }}>
          <Box
            sx={{
              px: 1.5,
              pb: 1.5,
              pt: 0.25,
              borderTop: `1px solid ${designTokens.border}`,
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search posts or people..."
              value={searchQuery}
              onChange={handleSearchInput}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRounded sx={{ color: "#64748B", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={handleClearSearch}
                        aria-label="Clear search"
                        sx={{ color: designTokens.textMuted, p: 0.4 }}
                      >
                        <CloseRounded fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "999px",
                  backgroundColor: designTokens.surface,
                  fontSize: "0.875rem",
                },
              }}
            />
          </Box>
        </Collapse>
      )}
    </AppBar>
  );
}

export default Navbar;
