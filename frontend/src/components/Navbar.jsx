
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  IconButton,
} from "@mui/material";

import {
  Search,
  NotificationsNone,
} from "@mui/icons-material";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#111a2e",
        borderBottom: "1px solid #26334d",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          px: { xs: 1.5, sm: 3 },
          minHeight: { xs: "60px", sm: "70px" },
          gap: 1,
        }}
      >
        {/* Logo */}
        <Typography
          sx={{
            color: "#4f8cff",
            fontWeight: "bold",
            fontSize: { xs: "21px", sm: "28px", md: "32px" },
            whiteSpace: "nowrap",
          }}
        >
          SocialHub
        </Typography>

        {/* Navbar actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.3, sm: 1.5, md: 2 },
          }}
        >
          <IconButton
            size="small"
            sx={{ color: "white", p: { xs: 0.7, sm: 1 } }}
          >
            <Search fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            sx={{
              color: "white",
              p: { xs: 0.7, sm: 1 },
              display: { xs: "none", sm: "inline-flex" },
            }}
          >
            <NotificationsNone />
          </IconButton>

          <Avatar
            sx={{
              bgcolor: "#3478f6",
              width: { xs: 32, sm: 42 },
              height: { xs: 32, sm: 42 },
              fontSize: { xs: 17, sm: 22 },
            }}
          >
            H
          </Avatar>

          <Button
            variant="outlined"
            onClick={handleLogout}
            sx={{
              color: "white",
              borderColor: "#3478f6",
              fontSize: { xs: "10px", sm: "13px" },
              minWidth: "auto",
              px: { xs: 1, sm: 2 },
              py: { xs: 0.6, sm: 1 },
              whiteSpace: "nowrap",
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
