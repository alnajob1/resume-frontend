import { TextFields } from '@mui/icons-material'
import { Button, Container, Typography } from '@mui/material'
import TextField from '@mui/material/TextField';

import SearchIcon from '@mui/icons-material/Search';

import { Link } from 'react-router-dom'
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import React, { useEffect, useState } from 'react'
import { deleteResumeAPI, displayResumeAPI } from '../services/apiServices'


export default function Saved() {
  

  const [allResume,setAllResume]=useState([])
 const getAllResume = async () => {
    try {
      const response = await displayResumeAPI()
      console.log(response)
      setAllResume(response.data)
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllResume()
  }, [])

const deleteResume=async (id)=>{

  try{

   const response=await deleteResumeAPI(id)
   console.log(response);
  
   if(response.status===200){
    alert("deleted successfully")
     
   }
   getAllResume()


  }
  catch(error){

console.log(error);

  }

}


  return (
    <div>
      <Container>

        <Typography variant="h3" sx={{textAlign:"center",mt:'40px',mb:"10px"}}>
        All Saved Resumes


      </Typography>

       <Typography variant="p" sx={{textAlign:"center",m:'40px'}}>
        All resumes submitted  to the platform in one place,allowing  administrators or recruitors to efficently


      </Typography>
      <br />

      <TextField placeholder="Enter Job Title" sx={{width:"100%",my:'10px',position:'relative'}} size="small"/>
      <SearchIcon sx={{position:'absolute',right:'200px',top:'215px'}} />

      </Container>


<TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell align="right">Resume</TableCell>
            <TableCell align="right">Job Role</TableCell>
            <TableCell align="right">...</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
         
          {
            allResume.length>0? allResume.map(item=>(

                <TableRow key={  item.id} >
              <TableCell component="th" scope="row" >
            {item.id}
              </TableCell>
              <TableCell align="right"><Link to={`/resume/${item.id}`}>{item.name}</Link></TableCell>
              <TableCell align="right">{item.jobTitle}</TableCell>
              <TableCell align="right"><Button sx={{backgroundColor:"red",color:"white"}}
              onClick={()=>deleteResume(item.id)}
              >Delete</Button></TableCell>
             
            </TableRow>
            ))
            
            :"No Data"
          }

        
          
        </TableBody>
      </Table>
    </TableContainer>


    <br/><br/>
     


    </div>
  )
}
