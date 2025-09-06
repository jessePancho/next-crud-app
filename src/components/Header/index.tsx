import { Box, Typography } from "@mui/material";
import { FC } from "react";

const Header: FC = () => {
  return (
    <Box component='header' role="banner">
      <Typography
        variant="h3"
        aria-label="Contact Manager App"
        sx={{
          textAlign: "center",
          color: "#E3E6EB",
          fontWeight: 600,
          letterSpacing: "1px",
          textShadow: "0 1px 4px rgba(0,0,0,0.4)",
          mb: 3, lor: '#e0e0e0'
        }}>Contact Manager App</Typography>
    </Box>
  )
}

export default Header;