import { Check, Lock, Mail, Menu, Triangle, User } from 'lucide-react'
import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
export const ForgetPassLayout = () => {
    const [level, SetLevel] = useState(1)

    return (

        <div className='
  h-screen 
  w-full 
  flex 
  flex-col 
  bg-bottom
  md:bg-center 
  bg-no-repeat
  
 gap-20
   m-auto
  md:bg-[url("/register/forgetpassbackground.png")]
  bg-size-[100%_80%]
  md:bg-size-[100%_100%]
 relative
'>


            <div className=" flex md:flex-col absolute  items-center top-20 left-1/2 -translate-x-1/2 md:-translate-y-1/2 md:top-1/2 gap-2 md:left-12">
                <div
                    className={`
    w-8 md:w-10 flex justify-center items-center aspect-square rounded-full
    ${level > 1
                            ? "bg-black md:bg-[#06B03C] text-white"
                            : level === 1
                                ? "bg-[#9B0EE1] text-white"
                                : "bg-white text-black"
                        }
  `}
                >
                    {level > 1 ? <Check /> : <Mail />}
                </div>
                <div className="hidden md:flex   flex-col items-center gap-0">
                    <div
                        className="h-24 border-l-[1.5px] border-dashed"
                        style={{
                            borderImageSource:
                                "linear-gradient(180deg, #F7F7F7 0%, #878787 71.15%)",
                            borderImageSlice: 1,
                        }}
                    ></div>
                    <Triangle className="w-3 aspect-square rotate-x-180 h-fit" color="gray" fill="gray" />

                </div>
                <div className=" md:hidden flex items-center">
                    <div
                        className="w-24 border-t-[1.5px] border-dashed"
                        style={{
                            borderImageSource:
                                "linear-gradient(90deg, #F7F7F7 0%, #878787 71.15%)",
                            borderImageSlice: 1,
                        }}
                    />

                    <Triangle className="rotate-90 w-3 aspect-square " color="gray" fill="gray" />

                </div>
                <div
                    className={`
    w-8 md:w-10 flex justify-center items-center aspect-square rounded-full
    ${level > 2
                            ? "bg-black md:bg-[#06B03C] text-white"
                            : level === 2
                                ? "bg-[#9B0EE1] text-white"
                                : "bg-white text-black"
                        }
  `}
                >
                    {level > 2 ? <Check /> : <Lock/>}
                </div>


            </div>
            <div className='flex justify-between items-center px-6 md:px-22 py-6'>
                <div className='flex justify-center items-center border bg-white md:bg-inherit border-gray-200 rounded-full w-10 aspect-square'> <Menu className='text-[#9B0EE1] ' /></div>
                <div className=' hidden md:block'><img src="/Logo.png" alt="" /></div>
                <div className='md:hidden'><img src="/Logo.png" alt="" /></div>
            </div>
            <div className='flex justify-center flex-1 md:flex-none  bg-white items-center rounded-t-[65px] md:rounded-3xl shadow-[0px_0px_25px_0px_#3C8B8540]
                w-full  md:w-1/3 px-6 py-42 md:py-25 mb-0  md:m-auto'>
                <div className=' w-full'><Outlet context={SetLevel} /></div>


            </div>
        </div>

    )
}
