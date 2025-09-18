import React from "react";
import { Box, Typography, Chip } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Rating from "@mui/material/Rating";
import Divider from "@mui/material/Divider";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import MaleIcon from '@mui/icons-material/Male';

export default function InfoBox() {
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const skills = [
    "JavaScript", "Java", "React", "HTML", "CSS", "Python", "Material-UI", "MySQL", "PHP", "PostgreSQL"
  ]

  return (
    <Box>
      <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Typography component="h1" variant="h2" style={{ margin: 0 }}>
          Esteban
        </Typography>
        <Typography component="h2" variant="h2" style={{ display: 'flex', alignItems: 'center', margin: 0 }}>
          <LocationOnIcon fontSize="large" style={{ marginRight: 4 }} />Bulacan
        </Typography>
      </Box>
      <Typography variant="subtitle1">Full-Stack Developer</Typography>
      <Rating value={10} max={10} readOnly />
      <Divider sx={{ my: 2 }} />
      
      <Box sx={{ width: '100%' }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="About" />
          <Tab label="Skills" />
        </Tabs>

        <Box sx={{ minHeight: '240px' }}>
          {tabValue === 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="body1">
                <strong>Address:</strong> 123 Tabang, Plaridel, Bulacan, Philippines
              </Typography>
              <Typography variant="body1">
                <strong>Phone:</strong> +63 921 532 3232
              </Typography>
              <Typography variant="body1">
                <strong>Email:</strong> sherouemiya@gmail.com
              </Typography>
              <Typography variant="body1">
                <strong>Birthday:</strong> January 6, 2002
              </Typography>
              <Typography variant="body1">
                <strong>Gender:</strong> Male <MaleIcon sx={{ verticalAlign: 'middle'}} />
              </Typography>
            </Box>
          )}

          {tabValue === 1 && (
            <Box sx={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 2,
              width: '100%',
              maxWidth: '800px'
            }}>
              {skills.map((skill) => (
                <Chip key={skill} label={skill} color="primary" sx={{ width: 'fit-content' }} />
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}