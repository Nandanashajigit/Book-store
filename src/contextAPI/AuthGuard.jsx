import React, { createContext, useEffect, useState } from 'react'
export const routerContext=createContext()

function AuthGuard({children}) {
    const[role,setRole]=useState("")
    const[authorisedUser,setAuthorisedUser]=useState(false)

    useEffect(()=>{
        if(sessionStorage.getItem("user")&&sessionStorage.getItem("token")){
            const user=JSON.parse(sessionStorage.getItem("user"))
            setAuthorisedUser(true)
            setRole(user.role)
        }
    },[role,authorisedUser])
  return (
    <>
    <routerContext.Provider value={{role,setRole,authorisedUser,setAuthorisedUser}}>
      {children}
      </routerContext.Provider>
    </>
  )
}

export default AuthGuard
