import React from 'react'
import PageBanner from '../Component/PageBanner'
import BookingAssistancep from '../Component/BookingAssistancep/BookingAssistancep'

const BookingAssistance = () => {
  return (
    <div>
     <PageBanner 
     title="Booking Assistance "
     subtitle="Need help booking your movie tickets?"
      backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwOOB6YAZnaC8jb-53V7uJ25ZJHDSrX_bDkJ3w8Uh2xw&s"
      /> 

    
    
     {/*BookingAssistancep*/}
      <BookingAssistancep />
      </div>
  )
}

export default BookingAssistance