import React from 'react'
import PageBanner from '../Component/PageBanner'
import NowShowingp from '../Component/NowShowing/NowShowingp'

const NowShowingpage = () => {
  return (
    
     <div>
       <PageBanner
     title="Now Showing"
     subtitle=" Where entertainment comes to life!"
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB51Ar9yV4Rejhr2PrAzUyIpj_pyKCcpmsfbEFM4KljA&s=10"
      /> 



     {/*NowShowingP*/}
      <NowShowingp />

      </div>
      
  )
}

export default NowShowingpage