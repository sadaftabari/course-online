import React from 'react'
import { DashboardProfileInfo } from './DashboardProfileInfo'
import { DashboardProfileImage } from './DashboardProfileImage'
import { useOutletContext } from "react-router-dom";
import { DashboardProfileLinks } from './DashboardProfileLinks';
import { DashboardProfileMap } from './DashboardProfileMap';
import Enter from './Enter';

export const DashboardProfile = () => {
      const { profileStep ,setUserData,userData} = useOutletContext();



  return (
   <>
   {profileStep===1&& <DashboardProfileInfo   setUserData={setUserData} userData={userData}/>}
   {profileStep===2&& <DashboardProfileImage userData={userData} setUserData={setUserData}/>}
  
   {profileStep===3&& <DashboardProfileMap userData={userData} setUserData={setUserData}/>}
   {profileStep===4&& <DashboardProfileLinks userData={userData} setUserData={setUserData}/>}
   {profileStep===5&& <Enter userData={userData} setUserData={setUserData}/>}
   
   
   
   </>
  )
}
