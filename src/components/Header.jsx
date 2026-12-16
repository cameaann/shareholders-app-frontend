import { Box, Typography } from "@mui/joy";
import React from "react";
import logo from "../assets/shareholders-logo.png";
import { BiLock } from "react-icons/bi";

const Header = () => {
  return (
    <Box sx={{ padding: "1rem 1rem 0rem 1rem", display: "block", width: "fit-content"  }}>
      <img
        src={logo}
        alt="Logo"
        style={{ width: "3rem", height: "auto" }}
      />
    </Box>
  );
};

export default Header;
