import React from "react";
import { styled } from "@mui/material/styles";
import { Box, Typography, Button } from "@mui/material";

const FooterContainer = styled("footer")({
  backgroundColor: "#625e5e",
  color: "white",
  padding: "20px",
  minHeight:'300px',
  // marginTop: "40px",
  fontWeight:'bold'
  
});

const Footer = () => {
  return (
    <FooterContainer >
      <Box sx={{display:'flex' ,flexDirection:'column'}}>
        <Typography variant="h3" component="h3" sx={{textAlign:'center'}}>
  Eslam Medhat
</Typography>

        <Typography variant="h4" component="h4" sx={{textAlign:'center'}}>
  MEARN STACK
</Typography>

        <Typography variant="h5" component="h5" sx={{textAlign:'center'}}>
 2026
</Typography>

      </Box>
    </FooterContainer>
  );
};

export default Footer;