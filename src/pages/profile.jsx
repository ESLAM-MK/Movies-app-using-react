import React, { useState } from "react";
import { Card, CardContent, Typography, Avatar, Stack, Chip, Divider } from "@mui/material";
import { red } from "@mui/material/colors";
import { useSelector } from "react-redux";

const Profile = () => {
//   const user = {
//     name: "Eslam Medhat",
//     email: "medhateslam88@gmail.com",
//     password: "$2b$10$ouDOX3nYABJpgDKDuXpYbO1PwsR6eeIYHzrnuiBYxMDhlgTllk8Ie",
//     genres: ["War"],
//     gender: "Male",
//     country: "Egypt",
//     loggedIn: false,
//     id: "uT_Zx9MkACc"
//   };
const user =useSelector(state=>state.users.currentUser)
  return (
    <Card
      sx={{
        maxWidth: 500,
        margin: "40px auto",
        borderRadius: 3,
        boxShadow: 3,
        p: 2
      }}
    >
      <CardContent >
        <Stack spacing={2} alignItems="center" sx={{display:'flex',alignItems:'center'}}>

          <Avatar sx={{ width: 120, height: 120 ,backgroundColor:"red"}}>
           <Typography variant="h2" fontWeight="bold"> {user.name.charAt(0)}</Typography>
          </Avatar>

          <Typography variant="h5" fontWeight="bold">
           Name: {user.name}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            <strong >Email:</strong> {user.email}
          </Typography>

          <Divider sx={{ width: "100%" }} />

          <Stack spacing={1} width="100%">

            <Typography>
              <strong>Gender:</strong> {user.gender}
            </Typography>

            <Typography>
              <strong>Country:</strong> {user.country}
            </Typography>

            <Typography>
              <strong>Status:</strong>{" "}
              {user.loggedIn ? "Online" : "Offline"}
            </Typography>

            <Typography>
              <strong>Favorite Genres:</strong>
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap">
              {user.genres.map((g, index) => (
                <Chip key={index} label={g} color="primary" />
              ))}
            </Stack>

          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default Profile;
