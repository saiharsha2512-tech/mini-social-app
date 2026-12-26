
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

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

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
                    Create Account
                </Typography>

                <Typography color="#8492aa" mt={1} mb={3}>
                    Join our community and start sharing.
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleSubmit}>
                    {["username", "email", "password"].map((field) => (
                        <TextField
                            key={field}
                            fullWidth
                            required
                            name={field}
                            label={field.charAt(0).toUpperCase() + field.slice(1)}
                            type={field === "password" ? "password" : "text"}
                            value={formData[field]}
                            onChange={handleChange}
                            margin="normal"
                            sx={{
                                input: { color: "white" },
                                label: { color: "#8492aa" },
                                "& .MuiOutlinedInput-root": {
                                    "& fieldset": { borderColor: "#26334d" },
                                    "&:hover fieldset": { borderColor: "#4f8cff" },
                                },
                            }}
                        />
                    ))}

                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{ mt: 3, py: 1.3 }}
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </Button>
                </Box>

                <Typography textAlign="center" mt={3} color="#8492aa">
                    Already have an account?{" "}
                    <Link to="/login" style={{ color: "#4f8cff" }}>
                        Login
                    </Link>
                </Typography>
            </Paper>
        </Box>
    );
}

export default Register;
