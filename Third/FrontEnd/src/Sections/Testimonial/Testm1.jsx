import React from 'react'
import './Testm1.css'


const Testm1 = (props) => {
  return (
    <>

    <div className='testm1-div1'>
      <div className='testm1-div2'>
        <div className='testm1-div2-1 '><div className='w-[99%] testm-space '></div><div className='test-logo-img'></div></div>
        <div className='testm1-div2-2'><h2>{props.comm} </h2>
          <div className=' ' >  <p>*{props.authn}</p></div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Testm1
