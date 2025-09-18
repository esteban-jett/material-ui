import React from "react";
import { Box } from "@mui/material";
import Header from "./components/Header";
import ProfileBox from "./components/ProfileBox";
import InfoBox from "./components/InfoBox";
import ThemeSwitch from "./components/ThemeSwitch";


export default function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Header />
           <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          padding: 4,
          justifyContent: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <ProfileBox />
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InfoBox />
        </Box>
      </Box>
    </Box>
  );
}




