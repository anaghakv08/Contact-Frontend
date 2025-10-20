import BASEURL from "./serverURL";
import commonAPI from "./commonAPI"

//add

export const addContactAPI=async(reqBody)=>{
    return await commonAPI("POST",`${BASEURL}/all-contacts`,reqBody)
}



//get

export const getContactAPI=async(id)=>{
    return await commonAPI("GET",`${BASEURL}/all-contacts/${id}`,{})
}

//get all

export const getAllContactAPI=async()=>{
    return await commonAPI("GET",`${BASEURL}/all-contacts`)
}


//update

export const updateContactAPI=async(id,reqBody)=>{
    return await commonAPI("PUT",`${BASEURL}/all-contacts/${id}`,reqBody)
}

//delete


export const deleteContactAPI=async(id)=>{
    return await commonAPI("DELETE",`${BASEURL}/all-contacts/${id}`)
}
