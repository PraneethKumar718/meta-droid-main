import { Footer, Navbar } from '../components';
import {
  Hero,
  AboutUs,
  Profile,
  Services,
  Testimonials,
  PropertiesWeService,
  RealEstateSales,
  HomeLoans,
  InteriorsServices,
  ContactUs,
} from '../sections';

const Page = () => (
  <div className="bg-primary-black overflow-hidden">
    <Navbar />
    <Hero />

    <div className="relative">
      <AboutUs />
      <div className="gradient-03 z-0" />
      <Profile />
    </div>

    <div className="relative">
      <Services />
      <div className="gradient-04 z-0" />
      <Testimonials />
    </div>

    <div className="relative">
      <PropertiesWeService />
      <div className="gradient-04 z-0" />
      <RealEstateSales />
    </div>

    <div className="relative">
      <HomeLoans />
      <div className="gradient-04 z-0" />
      <InteriorsServices />
    </div>

    <ContactUs />

    <Footer />
  </div>
);

export default Page;
