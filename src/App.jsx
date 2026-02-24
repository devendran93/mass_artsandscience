import { React, useState, useEffect } from 'react';
import Loader from './components/Loader';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import NewsMarquee from "./components/NewsMarquee";
import Navbar from "./components/Navbar";
import WhatsappIcon from "./components/WhatsappIcon";
import BannerMobile from "./components/BannerMobile";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Home from "./pages/Home";
import ContactUs from "./pages/ContactUs";
import PrincipalMsg from "./pages/PrincipalMsg";
import Offered from './pages/Offered';
import Faculty from "./pages/Faculty";
import Courselist from "./pages/Courselist";
import FeesStructure from "./pages/FeesStructure";
import AdmissionProcedure from "./pages/AdmissionProcedure";
import Attendance from "./pages/Attendance";
import CourseRegulation from "./pages/CourseRegulation";
import ApplicationDownloads from "./pages/ApplicationDownloads";
import English from "./pages/English";
import ComputerScience from "./pages/ComputerScience";
import BusinessAdministration from "./pages/BusinessAdministration";
import ComputerApplication from "./pages/ComputerApplication";
import Commerce from "./pages/Commerce";
import LifeSciences from "./pages/LifeSciences";
import Chemistry from "./pages/Chemistry";
import Maths from "./pages/Maths";
import Defence from "./pages/Defence";
import BCOMCA from "./pages/BCOMCA";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import InformationTechnology from "./pages/InformationTechnology";
import AI from "./pages/AI";
import Physics from "./pages/Physics";
import DMLT from "./pages/DMLT";
import Library from "./pages/Library";
import Laboratory from "./pages/Laboratory";
import Transport from "./pages/Transport";
import Xerox from "./pages/Xerox";
import ROPlant from "./pages/ROPlant";
import Cafeteria from "./pages/Cafeteria";
import Scholarship from "./pages/Scholarship";
import Sports from "./pages/Sports";
import Alumni from "./pages/Alumni";
import Grievances from "./pages/Grievances";
import Placement from "./pages/Placement";
import Gallery from "./pages/Gallery";
import RD from "./pages/RD";
import Journals from './pages/Journals';
import GovOrders from "./pages/GovOrders";
import Committee from "./pages/Committee";
import SocialWelfare from "./pages/SocialWelfare";
import Departments from "./pages/Departments"
import Event from './pages/Event';
import Faculty2 from './pages/Faculty2';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (e.g. for assets or API)
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <Router basename="/mass_artsandscience">
      <ScrollToTop />
      <ScrollToTopButton />
      <Topbar />
      <Banner />
      <BannerMobile />
      <NewsMarquee />
      <Navbar />
      <WhatsappIcon/>
      <Routes>
        {/* Home Page */}
        <Route path="/" index element={<Home />}/>

        {/* Pages */}

        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/principal" element={<PrincipalMsg />} />
        <Route path="/faculty" element={<Faculty />}/>
        <Route path="/offered" element={<Offered/>}  />
        <Route path="/academics/courselist" element={<Courselist />} />
        <Route path="/academics/fees-structure" element={<FeesStructure />} />
        <Route path="/academics/admission-procedure" element={<AdmissionProcedure />} />
        <Route path="/academics/attendance" element={<Attendance />} />
        <Route path="/academics/course-regulation" element={<CourseRegulation />} />
        <Route path="/academics/application-downloads" element={<ApplicationDownloads />} />
        {/* Dynamic Course Details Route */}
        <Route path="/departments" element={<Departments />}/>
        <Route path="/department/english" element={<English />} />
        <Route path="/department/computer-science" element={<ComputerScience />} />
        <Route path="/department/business-administration" element={<BusinessAdministration />} />   
        <Route path="/department/computer-application" element={<ComputerApplication />} />   
        <Route path="/department/commerce" element={<Commerce />} />   
        <Route path="/department/life-sciences" element={<LifeSciences />} /> 
        <Route path="/department/chemistry" element={<Chemistry />} /> 
        <Route path="/department/maths" element={<Maths />} />   
        <Route path="/department/defence" element={<Defence />} />     
        <Route path="/department/bcom-ca" element={<BCOMCA />} />  
        <Route path="/department/software-development" element={<SoftwareDevelopment />} />       
        <Route path="/department/information-technology" element={<InformationTechnology />} />  
        <Route path="/department/ai" element={<AI />} />             
        <Route path="/department/physics" element={<Physics />} />   
        <Route path="/department/dmlt" element={<DMLT />} />                                                                                                                                                             
        <Route path="/amenities/library" element={<Library />}/>
        <Route path="/amenities/laboratory" element={<Laboratory />}/>
        <Route path="/amenities/transport" element={<Transport />}/>
        <Route path="/amenities/xerox" element={<Xerox />}/>
        <Route path="/amenities/ro" element={<ROPlant />}/>
        <Route path="/amenities/cafeteria" element={<Cafeteria />}/>
        <Route path="/campus/alumni" element={<Alumni />}/>
        <Route path="/campus/grievances" element={<Grievances />}/>
        <Route path="/campus/committee" element={<Committee />}/>
        <Route path="/campus/social-welfare" element={<SocialWelfare />}/>
        <Route path="/campus/scholarship" element={<Scholarship />}/>
        <Route path="/campus/sports" element={<Sports />}/>
        <Route path="/placement" element={<Placement />}/>
        <Route path="/govt-orders" element={<GovOrders />}/>
        <Route path="/gallery" element={<Gallery />}/>
        <Route path="/rd" element={<RD />}/>
        <Route path="/journals" index element={<Journals />}/>
        <Route path="/events" element={<Event />}/>
        <Route path="/faculty2" element={<Faculty2 />}/>
        
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
