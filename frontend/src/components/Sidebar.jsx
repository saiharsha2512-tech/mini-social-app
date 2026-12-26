import { useState } from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import {
  BookmarkRounded,
  ExploreRounded,
  FavoriteRounded,
  HomeRounded,
} from "@mui/icons-material";
import { designTokens } from "../theme";

const menuItems = [
  { id: "all", label: "Home", shortLabel: "Home", icon: HomeRounded },
  { id: "foryou", label: "Explore", shortLabel: "Explore", icon: ExploreRounded },
  { id: "likes", label: "Liked Posts", shortLabel: "Liked", icon: FavoriteRounded },
  { id: "saved", label: "Saved Posts", shortLabel: "Saved", icon: BookmarkRounded },
];

function Sidebar({ activeItem, onSelectItem, stats = null }) {
  const [internalActive, setInternalActive] = useState("all");
  const current = activeItem || internalActive;

  const handleSelect = (id) => {
    setInternalActive(id);
    if (onSelectItem) {
      onSelectItem(id);
    }
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <Box
        component="aside"
        sx={{
          width: 248,
          minWidth: 248,
          position: "sticky",
          top: 68,
          height: "calc(100vh - 68px)",
          backgroundColor: "rgba(11, 16, 32, 0.65)",
          borderRight: `1px solid ${designTokens.border}`,
          px: 2,
          py: 3,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          overflowY: "auto",
        }}
      >
        <Box>
          <Typography
            variant="caption"
            sx={{
              color: "#64748B",
              fontWeight: 700,
              letterSpacing: "0.08em",
              px: 1.5,
              mb: 1.5,
              display: "block",
            }}
          >
            NAVIGATION
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = current === item.id;

              return (
                <Button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  startIcon={
                    <Icon
                      sx={{
                        fontSize: 20,
                        color: isActive
                          ? designTokens.primaryLight
                          : designTokens.textMuted,
                        transition: "color 0.2s ease",
                      }}
                    />
                  }
                  fullWidth
                  sx={{
                    position: "relative",
                    justifyContent: "flex-start",
                    px: 1.75,
                    py: 1.25,
                    borderRadius: "12px",
                    fontSize: "0.92rem",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? designTokens.textPrimary
                      : designTokens.textMuted,
                    background: isActive
                      ? "linear-gradient(90deg, rgba(37, 99, 235, 0.18) 0%, rgba(139, 92, 246, 0.08) 100%)"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(59, 130, 246, 0.28)"
                      : "1px solid transparent",
                    "&::before": isActive
                      ? {
                          content: '""',
                          position: "absolute",
                          left: 0,
                          top: "22%",
                          bottom: "22%",
                          width: 3,
                          borderRadius: "0 4px 4px 0",
                          background: designTokens.gradientPrimary,
                        }
                      : {},
                    "&:hover": {
                      backgroundColor: isActive
                        ? "rgba(37, 99, 235, 0.22)"
                        : designTokens.surfaceHover,
                      color: designTokens.textPrimary,
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>
        </Box>

        {/* Subtle Real Community Stats Card */}
        {stats && (
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mt: 3,
              borderRadius: "14px",
              backgroundColor: designTokens.surface,
              border: `1px solid ${designTokens.border}`,
              boxShadow: designTokens.cardShadow,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: designTokens.textMuted,
                fontWeight: 600,
                display: "block",
                mb: 1.5,
              }}
            >
              Community Snapshot
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 1,
                textAlign: "center",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: designTokens.textPrimary,
                  }}
                >
                  {stats.posts}
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748B" }}>
                  Posts
                </Typography>
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: designTokens.primaryLight,
                  }}
                >
                  {stats.likes}
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748B" }}>
                  Likes
                </Typography>
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: "#A78BFA",
                  }}
                >
                  {stats.comments}
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748B" }}>
                  Replies
                </Typography>
              </Box>
            </Box>
          </Paper>
        )}
      </Box>

      {/* Mobile / Tablet Bottom Navigation Bar */}
      <Box
        component="nav"
        aria-label="Mobile navigation"
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          backgroundColor: "rgba(11, 16, 32, 0.94)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderTop: `1px solid ${designTokens.border}`,
          px: 1,
          py: 0.75,
          pb: "calc(6px + env(safe-area-inset-bottom, 0px))",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = current === item.id;

          return (
            <Button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              sx={{
                flex: 1,
                minWidth: 0,
                minHeight: 50,
                py: 0.75,
                px: 0.5,
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                gap: 0.35,
                color: isActive
                  ? designTokens.primaryLight
                  : designTokens.textMuted,
                backgroundColor: isActive
                  ? "rgba(37, 99, 235, 0.14)"
                  : "transparent",
                "&:hover": {
                  backgroundColor: "rgba(37, 99, 235, 0.12)",
                },
              }}
            >
              <Icon sx={{ fontSize: 21 }} />
              <Typography
                variant="caption"
                sx={{
                  fontSize: "0.68rem",
                  fontWeight: isActive ? 600 : 500,
                  lineHeight: 1,
                  color: "inherit",
                  whiteSpace: "nowrap",
                }}
              >
                {item.shortLabel}
              </Typography>
            </Button>
          );
        })}
      </Box>
    </>
  );
}

export default Sidebar;
