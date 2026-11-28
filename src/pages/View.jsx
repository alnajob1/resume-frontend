
import React, { useEffect, useState } from 'react'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Preview from '../components/Preview'
import { Box, Paper } from '@mui/material'
import DownloadForOfflineRoundedIcon from '@mui/icons-material/DownloadForOfflineRounded'
import EditSquareIcon from '@mui/icons-material/EditSquare'
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft'
import Edit from '../components/Edit'
import { useNavigate, useParams } from 'react-router-dom'
import { downloadResumeAPI, uploadToCloudlinary, viewResumeAPI } from '../services/apiServices'
import html2canvas from 'html2canvas';
import { jsPDF } from "jspdf"
export default function View() {



const [resumeDetails, setResumeDetails] = useState({})
  const{id}=useParams()
  console.log(id);
  
const getAResume=async(id)=>{
  try{

    const response=await viewResumeAPI(id)
    console.log(response);

setResumeDetails(response.data)

  }
  catch(error){
    console.log(error)    
  }
}

const downloadPDF=async()=>{


    const canvas =await html2canvas(document.getElementById('pdf'),{
      scale:3})
    console.log(canvas);
    //canvas to imageURL
    const imageURL=canvas.toDataURL("image/png")
console.log(imageURL);

// creating pdf formate
    const pdf =new jsPDF("p","mm","a4")

    //define width and height
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth)/canvas.width;

    //add image to pdf
    pdf.addImage(imageURL,'PNG',0,0,pdfWidth,pdfHeight);

    //save the pdf
    pdf.save('resume.pdf')


    const timeZone=new Date()
    console.log(timeZone);
    const formattedDate=`${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
    console.log(formattedDate);

    try{

      const response=uploadToCloudlinary(imageURL)
      console.log(response);

      // save to download

      const result=await downloadResumeAPI({...resumeDetails,

        //add new id
        id:Date.now(),
        resumeId:resumeDetails.id,
        formattedDate,
        imageURL:response.secure_url
      })
      



    }
    catch(error)
    {
console.log(error);

    }
    
    
  }

    
useEffect(()=>{getAResume(id)},[id])

  const [open, setOpen] = useState(false)

  const navigate = useNavigate()




  return (
    <div>

      <Stack
        sx={{ justifyContent: "center", m: 6 }}
        spacing={2}
        direction="row"
      >

        <Button onClick={downloadPDF}>
         <DownloadForOfflineRoundedIcon /> Download PDF
        </Button>

        <Button
  sx={{ fontSize: "20px" }}
  variant="text"
  onClick={() => setOpen(true)}
>
  <EditSquareIcon />
  Edit CV
</Button>

        <Button
          sx={{ fontSize: "20px" }}
          variant="text"
          onClick={() => navigate('/')}
        >
          <KeyboardDoubleArrowLeftIcon />
          Home
        </Button>

      </Stack>

      <br />

      <Box sx={{ width: "100%", mt: 4, mb: 5 }}>
  <Preview resumeDetails={resumeDetails} />
</Box>

      <Edit
  open={open}
  handleClose={() => setOpen(false)}
  resumeDetails={resumeDetails}
  setResumeDetails={setResumeDetails}
/>

    </div>
  )
}
