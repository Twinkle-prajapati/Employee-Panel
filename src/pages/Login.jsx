import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Grid,
  Link,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import LoginImg from "../assets/login.svg";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("token", "dummy_token_123");
      toast.success(`Welcome ${user.name}!`);
      navigate("/employees");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 4, md: 8 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 400 }}>
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, textAlign: "center" }}>
            Employee Admin Login
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, textAlign: "center" }}>
            Please login to continue
          </Typography>

          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TextField
              fullWidth
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#704a67" }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#704a67" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#704a67",
                borderRadius: "8px",
                py: 1.2,
                fontWeight: "bold",
                "&:hover": { backgroundColor: "#835b79" },
              }}
            >
              Login
            </Button>

            <Typography variant="body2" sx={{ textAlign: "center", mt: 1 }}>
              Don't have an account?{" "}
              <Link component={RouterLink} to="/" underline="hover" sx={{ color: "#704a67", fontWeight: "bold" }}>
                Register
              </Link>
            </Typography>
          </form>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 6, display: "block", textAlign: "center" }}>
            ©2025 Employee Admin. All Rights Reserved.
          </Typography>
        </Box>
      </Grid>

      <Grid item size={{ xs: 0, md: 6, lg: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
        <Box
          sx={{
            height: "100%",
            backgroundImage: `url(${LoginImg})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </Grid>
    </Grid>
  );
};

export default Login;
