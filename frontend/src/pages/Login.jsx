
import { useState } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    Alert,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);

            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#0b1120",
                p: 2,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: "100%",
                    maxWidth: 430,
                    p: 4,
                    backgroundColor: "#111a2e",
                    border: "1px solid #26334d",
                    borderRadius: 3,
                    color: "white",
                }}
            >
                <Typography variant="h4" fontWeight="bold" color="#4f8cff">
                    SocialHub
                </Typography>

                <Typography variant="h5" fontWeight="bold" mt={3}>
                    Welcome Back
                </Typography>

                <Typography color="#8492aa" mt={1} mb={3}>
                    Login to continue to your community.
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        required
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin="normal"
                        sx={{
                            input: { color: "white" },
                            label: { color: "#8492aa" },
                        }}
                    />

                    <TextField
                        fullWidth
                        required
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        margin="normal"
                        sx={{
                            input: { color: "white" },
                            label: { color: "#8492aa" },
                        }}
                    />

                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{ mt: 3, py: 1.3 }}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </Button>
                </Box>

                <Typography textAlign="center" mt={3} color="#8492aa">
                    Don't have an account?{" "}
                    <Link to="/register" style={{ color: "#4f8cff" }}>
                        Register
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}

export default Login;
