import React, { useEffect, useState } from 'react'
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
import { displayDownloadAPI } from '../services/apiServices';
import Modal from '@mui/material/Modal';
import Chart from '../components/Chart';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
})); 


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
export default function Download() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const[downloadData,setDownloadData]=useState([])
console.log(downloadData);

  const getAllHistory=async ()=>{

    try{


      const response=await displayDownloadAPI()
      console.log(response);
      setDownloadData(response.data)
      
      

    }

    catch(error){
      console.log(error);
      
    }
    

  }


  
  
  useEffect(()=>{getAllHistory()},[])
  return (
  
    

    <div>


      <Typography variant='h4'sx={{p:3,ml:4}}>
        All Downloaded Resume details
      </Typography>
      <Box sx={{display:"flex",justifyContent:"space-between",mx:5,alignItems:"center"}}>
        <Typography variant='h3'sx={{p:3}}>
        Total downloaded Resume count is <span style={{color:"red"}}>10</span>
          
        
      </Typography>
      <Button variant="contained" sx={{backgroundColor:"brown",height:"40px"}}onClick={handleOpen} >View in chart</Button>

      </Box>

    
      
      <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
>
  <Box
    sx={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 550,
      bgcolor: 'background.paper',
      boxShadow: 24,
      borderRadius: 3,
      p: 4
    }}
  >

    <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
      Download History Chart
    </Typography>

    <Chart />

    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
      <Button variant="contained" onClick={handleClose}>
        Close
      </Button>
    </Box>

  </Box>
</Modal>
    
   <Box
  sx={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(420px, 420px))",
    gap: 3,
    m: 2,
    p: 2,
    alignItems: "stretch"
  }}
>


 {
  downloadData.length>0?
  downloadData.map(item=>( 
     <div> 
     
  <Paper
  elevation={3}
  sx={{
    p: 3,
    width: "100%",
    height: "100%",
    boxSizing: "border-box"
  }}
>
  
    <Typography variant="body" component="p" sx={{fontWeight:"bold",text:"15px"}}>
       <p>Date:{item?.formattedDate}</p>
    </Typography>

<br/>
    <Typography variant="body" component="p" sx={{fontWeight:"bold",fontSize:"25px"}}>
      {item.name}
    </Typography>
  
<Typography variant="body" component="p" sx={{text:"12px"}}>


Email: {item.email}<br/>
Location:{item.location}<br/>
LinkedIn: {item.linkedIn}<br/>
GitHub: {item.gitHub}<br/><br/>
</Typography>

<Typography variant="body" component="p" sx={{fontWeight:"bold",fontSize:"20px"}}>
  Professional Summary
</Typography><br />
{item.summary}
<br />
<Typography variant="body" component="p" sx={{fontWeight:"bold",fontSize:"20px"}}>
  Technical Skills
</Typography><br />
<Box  sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
  {

                    item?.skills?.map(item=>(

                          <Button variant="outlined" sx={{gap:2}} >{item}  </Button>


                    ))
                  }
</Box>

<br />
<Typography variant="body" component="p" sx={{fontWeight:"bold",fontSize:"20px"}}>
Education
</Typography>

- Degree: {item.degree}
- College:{item.college}
- Graduation Year:{item.year}
</Paper>
     </div>
  )):"No Downloads"

 }
        
      </Box>


      <section>
<Typography variant='h2'sx={{p:3,ml:4}}>
        Create an ATS friendly resume in minutes with AI
      </Typography>

      <Stack
        direction="row"
        
        spacing={20}
        sx={{m:'12px',p:3,mx:20}}
      >
         <Paper elevation={3} sx={{p:3,mx:20}} >
    
          <Typography>Add Your Resume details</Typography>
           <Typography>Our AI will generate skills and summary

           </Typography>
            <Typography>Step 1</Typography>
         </Paper>


         <Paper elevation={3} sx={{p:3}} >

           <Typography>Download  Your Resume</Typography>
           <Typography>Our AI will generate skills and summary

           </Typography>
            <Typography>Step 2</Typography>
         </Paper>
</Stack>


<Box sx={{display: "flex", justifyContent: "center",mb:3}}>
  <Link to={'/resume-details'}><Button variant="contained" sx={{backgroundColor:"brown"}}>Let's Start</Button></Link>
</Box>
        
      </section>
    </div>

    
  )
}
