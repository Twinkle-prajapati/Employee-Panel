import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2, color: "#835b79" }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Oops! Page not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The page you’re looking for doesn’t exist.
      </Typography>

      <Button
        variant="contained"
        sx={{ backgroundColor: "#835b79" }}
        onClick={() => navigate("/employees")}
      >
        Go Back to Employee Page
      </Button>
    </Box>
  );
};

export default NotFound;
