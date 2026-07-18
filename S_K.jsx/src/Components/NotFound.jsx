import React from 'react'
import { Links } from 'react-router-dom'

export const NotFound = () => {
    return (
        <div className='
  h-screen 
  w-full  
  md:bg-center 
  bg-no-repeat
 items-center
 gap-20
   m-auto
  md:bg-[url("/404Page.png")]
  bg-[url("/404Phone.png")]
bg-size-[100%_100%]
relative
'>



            <div className=' w-80 md:w-120 absolute bottom-1/4 flex flex-col justify-center gap-6 left-1/2 -translate-x-1/2'>
                <p className='text-center font-bold text-lg'>صفحه‌ای که به دنبال آن هستید، گم شده یا دیگر وجود ندارد <br />!!!
                    می‌توانید به صفحه اصلی ما برگردید</p>
                <button className='bg-[#9B0EE1] text-white font-bold text-lg py-1.75 px-6.5 rounded-lg m-auto text-center'>برگشت به صفحه اصلی</button>
            </div>


        </div>
    )
}
