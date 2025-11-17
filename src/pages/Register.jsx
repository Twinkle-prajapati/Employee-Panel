import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  InputAdornment,
  IconButton,
  Link,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock, Person } from "@mui/icons-material";
import { useState } from "react";
import { toast } from "react-toastify";
import SignUpImg from "../assets/register.svg";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const handleRegister = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existingUser = users.find((u) => u.email === data.email);
    if (existingUser) {
      toast.error("User with this email already exists");
      return;
    }

    const newUser = { id: users.length + 1, name: data.name, email: data.email, password: data.password };
    const updatedUsers = [...users, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    toast.success("Registration successful!");
    reset();
    navigate("/login");
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      <Grid
        item
        xs={12}
        md={6}
        sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", px: { xs: 4, md: 8 } }}
      >
        <Box sx={{ width: "100%", maxWidth: 600 }}>
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 1, textAlign: "center" }}>
            Employee Admin Sign Up
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, textAlign: "center" }}>
            Create your account
          </Typography>

          <form onSubmit={handleSubmit(handleRegister)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Controller
              name="name"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Name"
                  fullWidth
                  size="small"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: "#704a67" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            <Controller
              name="email"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  fullWidth
                  size="small"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: "#704a67" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Password"
                  fullWidth
                  size="small"
                  type={showPassword ? "text" : "password"}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "#704a67" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ backgroundColor: "#704a67", borderRadius: "8px", py: 1.2, fontWeight: "bold", "&:hover": { backgroundColor: "#835b79" } }}
            >
              Register
            </Button>

            <Typography variant="body2" sx={{ textAlign: "center", mt: 1 }}>
              Already have an account?{" "}
              <Link component={RouterLink} to="/login" underline="hover" sx={{ color: "#704a67", fontWeight: "bold" }}>
                Login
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
            backgroundImage: `url(${SignUpImg})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </Grid>
    </Grid>
  );
}
