import React from 'react'
import PageBanner from '../Component/PageBanner'
import Contactoo from '../Component/Contact/Contactoo'

const Contact = () => {
  return (
    <div> 
      <PageBanner 
     title="Contact"
     subtitle=" We value our customers and are always happy to hear from you."
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfoIaNdSAJ8Hlex6Qv8cc6uRniMFQALwZx7s3AOG6Arg&s=10"
      /> 

      {/* Contact Us */}
      <Contactoo />
      </div>
  )
}

export default Contact