import React from 'react'
import PageBanner from '../Component/PageBanner'
import ReportProblemp from '../Component/ReportProblem/ReportProblemp'

const Reportproblem = () => {
  return (
    <div><PageBanner 
     title="Report Problem"
     subtitle="Our team is ready to listen to your concerns and help resolve any issues as quickly as possible."
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmL4ajEbxAal0n8YuamB3SFEJHVLH2oGLRT4cmRMZFKQ&s=10"
      /> 
      
       {/*ReportProblemp*/}
      < ReportProblemp/>
      
      </div>
  )
}

export default Reportproblem