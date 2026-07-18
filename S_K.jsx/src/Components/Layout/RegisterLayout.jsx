import { Check, Menu, Phone, Settings, Triangle, User } from 'lucide-react'
import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

const RegisterLayout = () => {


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
  bg-[#9B0EE1]
  md:bg-[url("/register/authBackground.png")]
   bg-[url("/register/bgmobile.png")]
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
                                ? "  bg-[#3C8B85] md:bg-[#9B0EE1] text-white"
                                : "bg-white text-black"
                        }
  `}
                >
                    {level > 1 ? <Check /> : <Phone />}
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
                                ? "bg-[#3C8B85] md:bg-[#9B0EE1] text-white"
                                : "bg-white text-black"
                        }
  `}
                >
                    {level > 2 ? <Check /> : <Settings />}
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
                        className="w-21 border-t-[1.5px] border-dashed"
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
    ${level > 3
                            ? "bg-black md:bg-[#06B03C] text-white"
                            : level === 3
                                ? "bg-[#3C8B85] md:bg-[#9B0EE1] text-white"
                                : "bg-white text-black"
                        }
  `}
                >
                    {level > 3 ? <Check /> : <User />}
                </div>
            </div>

            <div className=' flex justify-between items-center px-6 md:px-22  py-6'>
                <div className='flex justify-center items-center border bg-white md:bg-inherit border-gray-200 rounded-full w-10 aspect-square'> <Menu className='text-[#9B0EE1] ' /></div>
                <div className=' hidden md:block'><img src="/Logo.png" alt="" /></div>
                <div className='md:hidden'><img src="/Logomobile.png" alt="" /></div>





            </div>
            <div className='flex justify-center items-center gap-20 w-4/5 m-auto'>
                <div className=' w-full hidden md:block relative'><img src="/register/girl.png" alt="" />
                    <Link to="/login" className='absolute flex items-center justify-center top-50 bg-[#3C8B85] right-10 px-12.5 pb-3 pt-1.75 rounded-2xl text-white'> ورود</Link>                </div>
                <div className=' w-full'><Outlet context={SetLevel} /></div>
            </div>
        </div>

    )
}

export default RegisterLayout