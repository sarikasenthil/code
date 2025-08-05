
// src/Components/Scan.jsx
import React from "react";
import { Card, CardContent, CardMedia, Typography, Box } from "@mui/material";

const Scan = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width:"100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#d6e2f0",
        padding: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 300,
          borderRadius: 4,
          boxShadow: 3,
          textAlign: "center",
        }}
      >
        <CardMedia
          component="img"
          height="250"
          image="/code.png" // Image inside public folder
          alt="QR Code"
        />
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            Improve your front-end skills by building projects
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Scan;
