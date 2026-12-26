
import { Box, Typography, Button } from "@mui/material";

import {
  Home,
  Explore,
  Favorite,
  Bookmark,
} from "@mui/icons-material";

const menuItems = [
  { label: "Home", icon: <Home /> },
  { label: "Explore", icon: <Explore /> },
  { label: "Liked Posts", icon: <Favorite /> },
  { label: "Saved Posts", icon: <Bookmark /> },
];

function Sidebar() {
  return (
    <Box
      sx={{
        width: 230,
        minWidth: 230,
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "#111a2e",
        borderRight: "1px solid #26334d",
        padding: 2,

        // Hide sidebar on mobile
        display: { xs: "none", md: "block" },
      }}
    >
      <Typography
        variant="subtitle2"
        sx={{ color: "#8492aa", mb: 2 }}
      >
        MENU
      </Typography>

      {menuItems.map((item) => (
        <Button
          key={item.label}
          startIcon={item.icon}
          fullWidth
          sx={{
            justifyContent: "flex-start",
            color: "#d5deef",
            padding: 1.5,
            mb: 1,
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#1d2b45",
            },
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );
}

export default Sidebar;
