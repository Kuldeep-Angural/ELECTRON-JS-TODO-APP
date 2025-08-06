import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Tab,
  Tabs,
} from "@mui/material";

const Auth = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setError("");
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const handleInputChange = (e) => {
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
      if (activeTab === 1) {
        // Registration
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords do not match");
          return;
        }

        const response = await window.api.auth.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });

        if (response.success) {
          localStorage.setItem("USER", JSON.stringify(response.user));
          localStorage.setItem("token", response.token);
          navigate("/dashboard");
        } else {
          setError(response.error || "Registration failed");
        }
      } else {
        // Login
        const response = await window.api.auth.login({
          email: formData.email,
          password: formData.password,
        });

        if (response.success) {
          localStorage.setItem("USER", JSON.stringify(response.user));
          localStorage.setItem("token", response.token);
          navigate("/dashboard");
        } else {
          setError(response.error || "Login failed");
        }
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Auth error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.100",
      }}
    >
      <Card sx={{ maxWidth: 400, width: "100%", mx: 2 }}>
        <CardContent>
          <Typography variant="h5" component="h1" align="center" gutterBottom>
            Welcome to TodoApp
          </Typography>

          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ mb: 3 }}
          >
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            {activeTab === 1 && (
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                type="text"
                value={formData.name || ""}
                onChange={handleInputChange}
                margin="normal"
                required
                disabled={loading}
              />
            )}
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              margin="normal"
              required
              disabled={loading}
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              margin="normal"
              required
              disabled={loading}
            />
            {activeTab === 1 && (
              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                margin="normal"
                required
                disabled={loading}
              />
            )}
            <Button 
              type="submit" 
              variant="contained" 
              fullWidth 
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading 
                ? "Please wait..." 
                : (activeTab === 0 ? "Login" : "Register")}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Auth;