import React from "react";
import { Box, Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";

export default function ProfileBox() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: 4,
        flex: "0 0 auto",
      }}
    >
      <Avatar
        alt="Joshua Garcia"
        src="https://cdn.balita.net.ph/wp-content/uploads/2016/09/Joshua-Garcia-copy.jpg"
        sx={{
          width: "300px",
          height: "300px",
          mb: 2,
        }}
      />
      <Typography variant="h3">Esteban, Jett R.</Typography>
      <Typography variant="h5">Full-Stack Developer</Typography>
    </Box>
  );
}