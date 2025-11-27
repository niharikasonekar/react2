import React from 'react'
import './telwin.css'
import img1 from "./assets/react.svg"
// const telwin = () => {
//   return (
//     <>
//     <div className='text-blue-600 border-4'>
//       niharika sonekar
//     </div>
//        <button className='border-2 text-green-500'> clicke me</button>
//        </>
//   )
// }

// export default telwin
// ======================================================================================25/11/2025


const APP=()=>{
  return(
    <>
<header className='border w-full h-16 flex justify-between items-center px-3'>
  <img src={img1}alt="" />
  <ul className='hidden sm:flex md:flex gap-5'>
    <li>home</li>
    <li>about</li>
    <li>service</li>
    <li>contact</li>
  </ul>
  <button  className='border bg-emerald-400 rounded-2xl p-2'></button>
</header>

    </>
  )
}


export default APP
