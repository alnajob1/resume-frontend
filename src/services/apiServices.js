import axiosServices from "../api/axiosServices";

//resume add cheyanda api code 
export const addResumeAPI=async (reqBody)=>{

    return await axiosServices("POST",'/resumes',reqBody)


}
export const displayResumeAPI=async (reqBody)=>{

    return await axiosServices("GET",'/resumes',reqBody)


}

export const deleteResumeAPI=async (id)=>{

    return await axiosServices("DELETE",`/resumes/${id}`,{})


}
export const viewResumeAPI=async (id)=>{

    return await axiosServices("GET",`/resumes/${id}`,{})


}

export const editResumeAPI=async (id,reqBody)=>{

    return await axiosServices("PUT",`/resumes/${id}`,reqBody)


}


export const downloadResumeAPI=async (reqBody)=>{

    return await axiosServices("POST",'/history',reqBody)


}


export const displayDownloadAPI=async (reqBody)=>{

    return await axiosServices("GET",'/history',{})


}

export const uploadToCloudlinary= async(imageData)=>{
   
    const formData= new FormData()
    formData.append("file",imageData)
    formData.append(
        "upload_preset",
    "resume_builder")
    const response=await fetch("https://api.cloudinary.com/v1_1/hydja3lj/image/upload",{

        method:"POST",
        body:formData
    })
    const result=await response.json()
    return result 
}