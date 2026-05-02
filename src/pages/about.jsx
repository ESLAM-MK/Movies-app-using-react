import { Box, Typography, Avatar, Stack, Chip, Grid, Paper } from "@mui/material";

const About = () => {
  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", px: 2, py: 6 }}>

      <Typography variant="h3" textAlign="center" fontWeight="bold" mb={5}>
        About Me
      </Typography>

      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>

        <Grid container spacing={4} alignItems="center">

          <Grid item xs={12} md={4}>
            <Box display="flex" justifyContent="center">
              <Avatar
                src="/images/mee.PNG"
                sx={{ width: 200, height: 200 }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={8}>

            <Typography variant="h4" fontWeight="bold">
              Eslam Medhat
            </Typography>

            <Typography variant="h6" color="primary" mb={2}>
              Full Stack Web Developer
            </Typography>

            <Typography paragraph>
              Hello! I'm <b>Eslam Medhat</b>, a Full Stack Web Developer with expertise in building modern web applications using Angular, Node.js, and other cutting-edge technologies. I enjoy creating responsive, user-friendly, and performant web solutions.
            </Typography>

            <Typography paragraph>
              I focus on clean code, scalable architecture, and delivering high-quality products that solve real problems.
            </Typography>

            <Typography variant="h6" fontWeight="bold" mt={3} mb={2}>
              Skills:
            </Typography>

            <Stack direction="row" flexWrap="wrap" gap={1}>
              <Chip label="Angular" color="primary" />
              <Chip label="Node.js" color="success" />
              <Chip label="HTML" color="warning" />
              <Chip label="CSS" color="info" />
              <Chip label="JavaScript" />
              <Chip label="TypeScript" color="secondary" />
              <Chip label="MongoDB" color="error" />
              <Chip label="REST API" color="primary" />
            </Stack>

          </Grid>

        </Grid>

      </Paper>

    </Box>
  );
};

export default About;