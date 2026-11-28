import React from 'react'
import Box from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { Bolt } from '@mui/icons-material';
export default function Footer() {
  return (
    <div>
     
      <Box
        sx={{
          display:"flex",
          justifyContent:"space-around",
          
          width: "100%",
          height: 200,
          borderRadius: 1,
          bgcolor: 'black',
          
          
        }}
      >


        <Box sx={{width:"500px",textAlign:"justify"}}>



        <Typography variant='h6' sx={{color:"white",px:3,pt:3}}>
          AI rBuilder
        </Typography>
        <Typography variant='body
        ' component='p' sx={{color:"white",px:3,pb:4}}>
            An AI rBuilder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the AI Powered Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes.
        </Typography>


        </Box>
     

     <Box>
      mslmsnsksnk
     </Box>
       <Box>
        <Typography variant='h6' sx={{color:"white",px:3,pt:3}}>
         
        </Typography>
        <Typography variant='body
        ' component='p' sx={{color:"white",px:3,pb:4}}>
           Contact Us<br/>

✉ resumebuilder@gmail.com
<br/><br/>
☎ 9087654321
<br/><br/>
Connect With Us
<br/><br/>
Instagram | Facebook | WhatsApp
        </Typography>
          
        </Box>
        
        </Box>

    </div>
  )
}
