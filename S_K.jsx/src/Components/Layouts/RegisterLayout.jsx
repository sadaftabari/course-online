import { Menu } from 'lucide-react'
import React from 'react'
<<<<<<< HEAD
import { Outlet } from 'react-router-dom'
=======
import { Link, Outlet } from 'react-router-dom'
>>>>>>> f0d3dab9b2308f060caf7909294519cad13095d2

const RegisterLayout = () => {
    return (

        <div className='
  h-screen 
  w-full 
  flex 
  flex-col 
  bg-bottom
  md:bg-center 
  bg-no-repeat
  bg-[#9B0EE1]
  md:bg-[url("/register/authBackground.png")]
   bg-[url("/register/bgmobile.png")]
  bg-size-[100%_80%]
  md:bg-size-[100%_100%]

'>
            <div className='flex justify-between items-center  px-22 py-6'>
                <div className='flex justify-center items-center border bg-white md:bg-inherit border-gray-200 rounded-full w-10 aspect-square'> <Menu className='text-[#9B0EE1] ' /></div>
                <div className=' hidden md:block'><img src="/Logo.png" alt="" /></div>
                <div className='md:hidden'><img src="/Logomobile.png" alt="" /></div>
            </div>
<<<<<<< HEAD
            <div className='flex justify-center items-center w-4/5 m-auto'>
                <div className=' w-full hidden md:block'><img src="/register/girl.png" alt="" /></div>
=======
            <div className='flex justify-center items-center gap-20 w-4/5 m-auto'>
                <div className=' w-full hidden md:block relative'><img src="/register/girl.png" alt="" />
<Link to="/login" className='absolute top-50 bg-[#3C8B85] right-10 px-12.5 py-2.5 rounded-2xl text-white'> ورود</Link>                </div>
>>>>>>> f0d3dab9b2308f060caf7909294519cad13095d2
                <div className=' w-full'><Outlet/></div>
            </div>
        </div>

    )
}

export default RegisterLayout