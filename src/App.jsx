import { React, useState, useEffect } from 'react';
import Loader from './components/Loader';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import NewsMarquee from "./components/NewsMarquee";
import Navbar from "./components/Navbar";
import WhatsappIcon from "./components/WhatsappIcon";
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
import Defence from "./pages/Defence";
import Commerce from "./pages/Commerce";
import BBA from "./pages/BBA";
import BCOMCA from "./pages/BCOMCA";
import BCA from "./pages/BCA";
import Chemistry from "./pages/Chemistry";
import BioChemistry from "./pages/Bio-Chemistry";
import BioTechnology from "./pages/Bio-Technology";
import Microbiology from "./pages/MicroBiology";
import Maths from "./pages/Maths";
import Physics from "./pages/Physics";
import CS from "./pages/CS";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import InformationTechnology from "./pages/InformationTechnology";
import AI from "./pages/AI";
import MCA from "./pages/MCA";
import MBA from "./pages/MBA";
import MCOM from "./pages/MCOM";
import MCOMCA from "./pages/MCOMCA";
import MSCCS from "./pages/MSCCS";
import MscBioTechnology from "./pages/Msc-Bio-Technology";
import MscMicroBiology from "./pages/Msc-MicroBiology";
import MscChemistry from "./pages/Msc-Chemistry";
import MscMaths from "./pages/Msc-Maths";
import MaEnglish from "./pages/Ma-English";
import MphilManagement from "./pages/Mphil-Management";
import PHDCS from "./pages/Phd-CS";
import PhdManagement from "./pages/Phd-Management";
import PhdEnglish from "./pages/Phd-English";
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
import Event from './pages/Event';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (e.g. for assets or API)
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <Router basename="/mass_artsandscience2">
      <ScrollToTop />
      <ScrollToTopButton />
      <Topbar />
      <Banner />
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
        <Route path="/department/ug/ba-english" element={<English />} />
        <Route path="/department/ug/ba-defence" element={<Defence />} />       
        <Route path="/department/ug/bcom" element={<Commerce />} />         
        <Route path="/department/ug/bba" element={<BBA />} />            
        <Route path="/department/ug/bcom-ca" element={<BCOMCA />} />
        <Route path="/department/ug/bca" element={<BCA />} />           
        <Route path="/department/ug/bsc-chemistry" element={<Chemistry />} />     
        <Route path="/department/ug/bsc-bio-chemistry" element={<BioChemistry />} />     
        <Route path="/department/ug/bsc-biotech" element={<BioTechnology />} />  
        <Route path="/department/ug/bsc-micro" element={<Microbiology />} />   
        <Route path="/department/ug/bsc-mathematics" element={<Maths />} />   
        <Route path="/department/ug/bsc-physics" element={<Physics />} />                                            
        <Route path="/department/ug/bsc-computer-science" element={<CS />} />
        <Route path="/department/ug/bsc-software-development" element={<SoftwareDevelopment />} />       
        <Route path="/department/ug/bsc-information-technology" element={<InformationTechnology />} />  
        <Route path="/department/ug/bsc-ai" element={<AI />} />  
        <Route path="/department/pg/mca" element={<MCA />} />  
        <Route path="/department/pg/mba" element={<MBA />} />    
        <Route path="/department/pg/mcom" element={<MCOM />} />    
        <Route path="/department/pg/mcom-ca" element={<MCOMCA />} />    
        <Route path="/department/pg/msc-computer-science" element={<MSCCS />} /> 
        <Route path="/department/pg/msc-biotech" element={<MscBioTechnology />} /> 
        <Route path="/department/pg/msc-micro" element={<MscMicroBiology />} /> 
        <Route path="/department/pg/msc-chemistry" element={<MscChemistry />} />  
        <Route path="/department/pg/msc-mathematics" element={<MscMaths />} />     
        <Route path="/department/pg/ma-english" element={<MaEnglish />} />  
        <Route path="/research/mphil-management" element={<MphilManagement />} />   
        <Route path="/research/phd-computer-science" element={<PHDCS />} />        
        <Route path="/research/phd-management" element={<PhdManagement />} />   
        <Route path="/research/phd-english" element={<PhdEnglish />} />                                                                                                                                            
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
        
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
