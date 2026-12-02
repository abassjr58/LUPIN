import PageBanner from "../Component/PageBanner";

import Bookingp from "../Component/Bookingp/Bookingp";

const Booking = () => {
  return (
    <div>
      <PageBanner
        title="Booking "
        subtitle="Enjoy the latest movies on the big screen"
        backgroundImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI_i5a7KExLREqGMM9_eaGwNakDXr28Juq82hcaO0KQQ&s=10"
      />

      


      {/*Bookingp*/}
      <Bookingp />
    </div>
  );
};

export default Booking;
