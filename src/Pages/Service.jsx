import React from 'react'
import PageBanner from '../Component/PageBanner'
import WhatWeOffer from '../Component/Service/WhatWeOffer'
import WhyChooseUs from '../Component/Service/WhyChooseUs'
import Last from '../Component/Service/Last'

const Service = () => {
  return (
    <div>
       <PageBanner 
     title="Our Service"
     subtitle=" We provide an exciting entertainment experience designed to make every visit special"
      backgroundImage="https://oemkiosks.com/img/cinemas/capa-1.jpg"
      /> 






  {/* What We Offer */}
  <WhatWeOffer />

  {/* Why we are your best entertainner */}
  <WhyChooseUs />

  {/* Last */}
    <Last />
      </div>
  )
}

export default Service