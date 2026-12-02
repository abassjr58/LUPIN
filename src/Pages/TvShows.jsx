import React from 'react'
import PageBanner from '../Component/PageBanner'
import TvShowsp from '../Component/TvShowsp/TvShowsp'

const TvShows = () => {
  return (
    <div><PageBanner 
     title="TV Shows"
     subtitle=" Your home for exciting television entertainment!"
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMwrA5jFDzaTChk6Bn2YQAZP25p9xHm_WmUt6YugzfMw&s=10"
      /> 
      
        {/*TVShowsp*/}
      <TvShowsp />
      
      </div>
  )
}

export default TvShows