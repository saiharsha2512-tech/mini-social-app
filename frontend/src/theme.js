import { createTheme } from "@mui/material/styles";

export const designTokens = {
  bg: "#0B1020",
  surface: "#151D32",
  surfaceHover: "#1A243D",
  inputBg: "#0E1528",
  primary: "#2563EB",
  primaryLight: "#60A5FA",
  secondary: "#8B5CF6",
  textPrimary: "#E8EEFF",
  textMuted: "#94A3B8",
  border: "rgba(148, 163, 184, 0.15)",
  borderStrong: "rgba(148, 163, 184, 0.28)",
  borderAccent: "rgba(96, 165, 250, 0.4)",
  gradientPrimary: "linear-gradient(135deg, #2563EB 0%, #6366F1 55%, #8B5CF6 100%)",
  gradientButton: "linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)",
  gradientButtonHover: "linear-gradient(135deg, #1D4ED8 0%, #4338CA 100%)",
  cardShadow: "0 4px 24px rgba(2, 6, 23, 0.32)",
  cardShadowHover: "0 10px 32px rgba(2, 6, 23, 0.45)",
  navbarBg: "rgba(11, 16, 32, 0.86)",
};

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
  "linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)",
  "linear-gradient(135deg, #6366F1 0%, #A855F7 100%)",
  "linear-gradient(135deg, #3B82F6 0%, #06B6D4 100%)",
  "linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)",
  "linear-gradient(135deg, #10B981 0%, #2563EB 100%)",
];

export function getAvatarGradient(name = "U") {
  const str = String(name || "U");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

export function formatRelativeTime(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffSeconds = Math.floor((now - date) / 1000);

  if (Number.isNaN(diffSeconds)) return "";
  if (diffSeconds < 60) return "Just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: designTokens.primary,
      light: designTokens.primaryLight,
      dark: "#1D4ED8",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: designTokens.secondary,
      light: "#A78BFA",
      dark: "#7C3AED",
    },
    background: {
      default: designTokens.bg,
      paper: designTokens.surface,
    },
    text: {
      primary: designTokens.textPrimary,
      secondary: designTokens.textMuted,
    },
    divider: designTokens.border,
    error: {
      main: "#F43F5E",
    },
    success: {
      main: "#10B981",
    },
  },
  typography: {
    fontFamily:
      '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.025em",
      color: designTokens.textPrimary,
    },
    h5: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: designTokens.textPrimary,
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "-0.015em",
      color: designTokens.textPrimary,
    },
    subtitle1: {
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.65,
    },
    body2: {
      lineHeight: 1.55,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "-0.005em",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: designTokens.bg,
          color: designTokens.textPrimary,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: "all 0.2s ease",
        },
        containedPrimary: {
          background: designTokens.gradientButton,
          boxShadow: "0 4px 14px rgba(37, 99, 235, 0.28)",
          "&:hover": {
            background: designTokens.gradientButtonHover,
            boxShadow: "0 6px 20px rgba(37, 99, 235, 0.38)",
            transform: "translateY(-1px)",
          },
          "&.Mui-disabled": {
            background: "rgba(148, 163, 184, 0.16)",
            color: "rgba(148, 163, 184, 0.55)",
            boxShadow: "none",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: designTokens.inputBg,
          borderRadius: 12,
          color: designTokens.textPrimary,
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.borderStrong,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: designTokens.primary,
            borderWidth: "1.5px",
          },
          "&.Mui-focused": {
            boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.16)",
          },
        },
        input: {
          color: designTokens.textPrimary,
          "&::placeholder": {
            color: "#64748B",
            opacity: 1,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: designTokens.textMuted,
          "&.Mui-focused": {
            color: designTokens.primaryLight,
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid transparent",
        },
        standardError: {
          backgroundColor: "rgba(244, 63, 94, 0.1)",
          borderColor: "rgba(244, 63, 94, 0.3)",
          color: "#FDA4AF",
          "& .MuiAlert-icon": {
            color: "#FB7185",
          },
        },
        standardInfo: {
          backgroundColor: "rgba(37, 99, 235, 0.1)",
          borderColor: "rgba(37, 99, 235, 0.3)",
          color: "#BFDBFE",
          "& .MuiAlert-icon": {
            color: "#60A5FA",
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: designTokens.border,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "#1E293B",
          color: designTokens.textPrimary,
          border: `1px solid ${designTokens.border}`,
          borderRadius: 8,
          fontSize: "0.75rem",
        },
      },
    },
  },
});

export default theme;
