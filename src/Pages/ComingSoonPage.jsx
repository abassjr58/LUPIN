import React from 'react'
import PageBanner from '../Component/PageBanner'
import ComingSoonp from '../Component/ComingSoonp/ComingSoonp'

const ComingSoonPage = () => {
  return (
    <div>
       <PageBanner
     title="Coming Soon"
     subtitle=" Where excitement begins before the movie even arrives!"
      backgroundImage="https://images.openai.com/static-rsc-4/g9A-FPqyF5EWXxYP0px9xnn3A5ygOuC16-Tm82tQMw2VgQV00h00yxMwmpxPLZmKYMFZhSsN-k_29mow2Kj1XM5OqUI0z15h81Bp5V8MBEvRSyK-fGXCteWFz9tK2c5AVF4qik5WeX071rvwV9qoSNK6vou4mxRKLQuld9B44owTN1hkgHMcofq1OieAtEN3?purpose=fullsize"
      />



     {/*ComingSoonP*/}
      <ComingSoonp />


      </div>
  )
}

export default ComingSoonPage