import AboutUsp from "../Component/AboutUsp/AboutUsp";
import PageBanner from "../Component/PageBanner";

const AboutUs = () => {
  return (
    <div>
      <PageBanner
        title="About Us"
        subtitle="Enjoy the latest movies on the big screen"
        backgroundImage="/images1.jpg"
      />

      {/*AboutUsp*/}
      <AboutUsp />

    </div>
  );
};

export default AboutUsp;
