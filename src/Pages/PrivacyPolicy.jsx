import React from 'react'
import PageBanner from '../Component/PageBanner'
import PrivacyPolicyp from '../Component/PrivacyPolicyp/PrivacyPolicyp'

const PrivacyPolicy= () => {
  return (
    <div><PageBanner 
     title="Privacy Policy"
     subtitle=" Your privacy is important to us.  "
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBHnhI6y4ocOCOWDxtlnGzaZdQ7LCy9cnYjLVdlFVQsQ&s=10"
      /> 
      
       {/*PrivacyPolicyp*/}
      <PrivacyPolicyp />
      
      </div>
  )
}

export default PrivacyPolicy