import React from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import { useRef } from 'react';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
export default function Edit({ open, handleClose ,resumeDetails,setResumeDetails}) {
 
console.log(resumeDetails);
 const skillRef=useRef()
 const addSkill=(skill)=>{


  console.log(skill);

  if(skill){
    const result=resumeDetails?.skills?.some(item=>item.includes(skill))
    if(result){
      alert("skills already exist")
    }
    else{
      alert("skill added")
      setResumeDetails({...resumeDetails,skills:[...(resumeDetails?.skills || []),skill]})
    }
    skillRef.current.value=""
 }
 else{
  alert("Invalid")
 }}

 const removeSkill=(skill)=>{
  setResumeDetails({...resumeDetails,skills:resumeDetails?.skills.filter(item=>item!==skill)})
 }
  return (
    <div>
    
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div>
                    <h1>Personal Details</h1>
                    <br />
                  
                <TextField 
                sx={{width:"500px"}} 
                id="outlined-basic" 
                label="Full Name"
                 variant="standard"  
                 width="200px"
                 value={resumeDetails.name}
         onChange={(e)=>setResumeDetails({...resumeDetails,name:e.target.value})} /><br />

                <TextField  
                sx={{width:"500px"}} 
                id="outlined-basic" 
                label="Location"
                 variant="standard" 
                 width="200px"
                  value={resumeDetails.location}
         onChange={(e)=>setResumeDetails({...resumeDetails,location:e.target.value})} /><br />
                <TextField 
                sx={{width:"500px"}}
                 id="outlined-basic" 
                 label="Choosen Job Title" 
                 variant="standard" 
                  width="200px"
                  />

                <h1>Contact Details</h1>
                    <br />
                  
                <TextField 
                sx={{width:"500px"}}
                 id="outlined-basic"
                  label="Email" 
                  variant="standard" 
                   width="200px"
                   value={resumeDetails.email}
              onChange={(e)=>setResumeDetails({...resumeDetails,email:e.target.value})} /><br />

                <TextField  
                sx={{width:"500px"}} 
                id="outlined-basic"
                 label="Contact Number"
                  variant="standard" 
                  width="200px" 
                  value={resumeDetails.contactNumber}
        onChange={(e)=>setResumeDetails({...resumeDetails,contactNumber:e.target.value})}
                  /><br />
                <TextField 
                sx={{width:"500px"}}
                 id="outlined-basic"
                 
                 label="Linked in Link"
                  variant="standard" 
                   width="200px"
                    value={resumeDetails.linkedIn}
          onChange={(e)=>setResumeDetails({...resumeDetails,linkedIn:e.target.value})}
                   />
                <TextField
                 sx={{width:"500px"}}
                  id="outlined-basic"
                   label="Github in Link"
                    variant="standard"  
                    width="200px"
                    value={resumeDetails.gitHub}
          onChange={(e)=>setResumeDetails({...resumeDetails,gitHub:e.target.value})}/>
              

              <h1>Education Details</h1>
                    <br />
                  
                <TextField 
                sx={{width:"500px"}} 
                id="outlined-basic" 
                label="Bachelors Degree"
                 variant="standard" 
                  width="200px"
                   value={resumeDetails.degree}
                onChange={(e)=>setResumeDetails({...resumeDetails,degree:e.target.value})}/><br />

                <TextField 
                 sx={{width:"500px"}}
                  id="outlined-basic"
                   label="College/University Name" 
                   variant="standard" 
                   width="200px" 
                   value={resumeDetails.college}
           onChange={(e)=>setResumeDetails({...resumeDetails,college:e.target.value})}/><br />


                <TextField sx={{width:"500px"}} id="outlined-basic" label="Year of Graduation" variant="standard"  width="200px"
                value={resumeDetails.year}
        onChange={(e)=>setResumeDetails({...resumeDetails,year:e.target.value})}
                />
                

                <h1>Skills</h1>

<TextField
  inputRef={skillRef}
  label="Add new Skill"
  variant="outlined"
  sx={{ width: "450px" }}
/>
&nbsp;
<Button
  variant="contained"  sx={{ width: "40px", height:"55px" }}
  onClick={() => addSkill(skillRef.current.value)}
>
  Add
</Button>
<br /><br />
<Box  sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
  {

                    resumeDetails?.skills?.map(item=>(

                          <Button variant="outlined" sx={{gap:2}} onClick={()=>removeSkill(item)}>{item}  X</Button>


                    ))
                  }
</Box>

                {/* <h1>Skills</h1>
                <Box sx={{display:"flex",gap:2,alignItems:"center"}}>
                  <TextField inputRef={skillRef} sx={{width:"450px"}} id="outlined-basic" label="Add new Skill" variant="filled"  width="500px" />
                <button sx={{width:"25px"}} onClick={()=>addSkill(skillRef.current.value)}> Add</button>
                  
                  {

                    resumeDetails?.skills?.map(item=>(

                          <Button>{item}</Button>


                    ))
                  }
                 
                </Box> */}


<br />


                  </div>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </div>
      
    
  )
}
