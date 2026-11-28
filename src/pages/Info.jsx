import { Stack, Box } from '@mui/material'
import React, { useState } from 'react'
import ResumeInput from '../components/ResumeInput'
import Preview  from '../components/Preview'





const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];



export default function Info() {

  const[resumeDetails,setresumeDetails]=useState({
  
  
    name:'',
    location:'',
    jobTitle:'',
    email:'',
    contactNumber:'',
    linkedIn:'',
    gitHub:'',
    degree:'',
    college:'',
    year:'',
    skills:[],
    summary:''
  
  })
  
  console.log(resumeDetails);
  return (
    <div>
      <Stack 
      direction={'row'}
      sx={{

        display:"flex",
        alignItems:"center",
        justifyContent:"space-evenly"
      }}>


        <Box sx={{width:'650px',p:3}}>
    <ResumeInput resumeDetails={resumeDetails} setresumeDetails={setresumeDetails}/>
        </Box>

        <Box sx={{width:'450px'}}>
          
    <Preview resumeDetails={resumeDetails}/>
        </Box>

      </Stack>
    </div>
  )
}
