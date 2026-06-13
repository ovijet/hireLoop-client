'use server'

import { serverMutation } from "../core/server"

export const createCompany=async (newCompany)=>{
    return serverMutation('/api/company',newCompany)
}

// const baseUrl=process.env.NEXT_PUBLIC_BASE_URL
// export const createCompany=async(newJobData)=>{
//     const res=await fetch(`${baseUrl}/api/company`,{
//         method:'POST',
//         headers:{
//             'Content-Type':'application/json'
//         },
//         body:JSON.stringify(newJobData),
//     })
//     return res.json()
// }

