import React from 'react';

import { Box, Typography, Button } from "@mui/material";
const Hero = () => {
    return (
        <div>

            <Box sx={{ height: "100vh", backgroundImage: "url(images/camp1.jpg)", backgroundSize: "cover", backgroundPosition: "center", position: "relative", color: "white", }} >
                <Box sx={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", }} />

                <Box sx={{ position: "absolute", bottom: "30%",  left: "10%",  zIndex: 2,   maxWidth: "700px",  }}>
                    <Typography variant="h3" fontWeight="bold" sx={{maxWidth: "650px" ,mr:5}}>
                       Enjoy your time with the latest
                    </Typography>
                      <Typography variant="h3" fontWeight="bold" sx={{maxWidth: "500px",textAlign:{xs:'start' ,md:'center'}}}>
                      ,most exciting movies and more!
                    </Typography>
                    <Typography variant="h5" sx={{ mt: 2 ,ml:5 }}>
                           All in one place
                    </Typography>

                    <Button variant="contained" color='warning' sx={{ mt: 3 ,ml:5 }}>
                        Watch Now
                    </Button>
                </Box>
            </Box>

        </div>
    );
}

export default Hero;
