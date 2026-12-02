import React from 'react'
import PageBanner from '../Component/PageBanner'
import FAQSp from '../Component/FAQSp/FAQSp'

const FAQs = () => {
  return (
    <div>
        <PageBanner 
     title="FAQs"
     subtitle=" Here you will find  about our movies, ticket bookings, payments, and cinema services."
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA-HdpQeCVkbPntr7ecw0soIYwu9fs22Sd5e7JUrq2ag&s=10"
      /> 
      
        {/*FAQSp*/}
      <FAQSp />
      
      </div>
  )
}

export default FAQs