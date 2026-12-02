import React from 'react'
import PageBanner from '../Component/PageBanner'
import HelpCenterp from '../Component/HelpCenterp/HelpCenterp'

const HelpCenter = () => {
  return (
    <div><PageBanner 
     title="Help Center"
     subtitle="Here is a Help Centre section for your Lupin Cinema website"
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZkR21h5ncrhM0nYD0ztfzynMgRbiCSBVyNP1ZWwoLSA&s=10"
      />



    
   
  {/*HelpCenterp*/}
      <HelpCenterp />
       </div>
  )
}

export default HelpCenter