import React from 'react'
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box'
import { Height } from '@mui/icons-material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Link } from 'react-router-dom';

export default function Preview({resumeDetails}) {
  
  return (
    <div>


     

       <Paper id='pdf' elevation={20} sx={{ width: "90%",
    maxWidth: "1000px",
    minHeight: "850px",
    margin: "auto",
    p: 4,
    boxSizing: "border-box"}} >
       
       <Typography variant="body" component="p" sx={{fontSize: "28px",
            fontWeight: "bold",
            mb: 1}}>
          
         </Typography>  
     
     <br/>
         <Typography variant="body" component="p" sx={{fontSize: "28px",
            fontWeight: "bold",
            mb: 1}}>
          {resumeDetails?.name}
         </Typography>
       
       <Divider sx={{ mb: 2 }} />
     <Box sx={{ mb: 3, lineHeight: 2 }}>

          <Typography sx={{ fontSize: "14px", lineHeight: 1.8 }}>
            <b>Name:</b> {resumeDetails?.name}
          </Typography>

          <Typography sx={{ fontSize: "14px", lineHeight: 1.8 }}>
            <b>Email:</b> {resumeDetails?.email}
          </Typography>

          <Typography sx={{ fontSize: "14px", lineHeight: 1.8 }}>
            <b>Location:</b> {resumeDetails?.location}
          </Typography>

          <Typography sx={{ fontSize: "14px", lineHeight: 1.8 }}>
            <b>LinkedIn:</b> {resumeDetails?.linkedIn}
          </Typography>

          <Typography sx={{ fontSize: "14px", lineHeight: 1.8 }}>
            <b>GitHub:</b> {resumeDetails?.gitHub}
          </Typography>

        </Box>
     
     
    {/* Professional Summary */}
        <Typography sx={{ fontSize: "19px", fontWeight: "bold", mb: 1 }}>
          Professional Summary
        </Typography>

        <Typography sx={{ fontSize: "15px", lineHeight: 1.8, mb: 3 }}>
          {resumeDetails?.summary}
        </Typography>

        {/* Technical Skills */}
        <Typography sx={{ fontSize: "19px", fontWeight: "bold", mb: 1 }}>
          Technical Skills
        </Typography>
<Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
          {resumeDetails?.skills?.map((item, index) => (////resume detailsinte ullil content udenkil mathram skillsikk pokan vendi
            <Button
              key={index}
              variant="outlined"
              size="small"
              sx={{ fontSize: "13px", textTransform: "none" }}
            >
              {item}
            </Button>
          ))}
        </Box>


    
     
    
 
   {/* Education */}
        <Typography sx={{ fontSize: "19px", fontWeight: "bold", mb: 1 }}>
          Education
        </Typography>

        <Box sx={{ fontSize: "15px", lineHeight: 2 }}>

          <Typography sx={{ fontSize: "15px", lineHeight: 2 }}>
            <b>Degree:</b> {resumeDetails?.degree}
          </Typography>

          <Typography sx={{ fontSize: "15px", lineHeight: 2 }}>
            <b>College:</b> {resumeDetails?.college}
          </Typography>

          <Typography sx={{ fontSize: "15px", lineHeight: 2 }}>
            <b>Graduation Year:</b> {resumeDetails?.year}
          </Typography>

        </Box>

     </Paper>
    </div>
  )
}
