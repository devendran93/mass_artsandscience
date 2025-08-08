/* If you add anypages in nav add in te both code desktop top view and down had a mobile view code
   so if you add an page, add in mobile view */

import { useState, useEffect } from 'react'
import { motion as Motion,AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css'

const BASE = "/mass_artsandscience2";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [AcademicsOpen, setAcademicsOpen] = useState(false);
  const [DepartmentOpen, setDepartmentOpen] = useState(false);
  const [UGOpen, setUGOpen] = useState(false);
  const [PGOpen, setPGOpen] = useState(false);
  const [ResearchOpen, setResearchOpen] = useState(false);
  const [AmenitiesOpen, setAmenitiesOpen] = useState(false);
  const [CampusOpen, setCampusOpen] = useState(false);
  const [FacultyOpen, setFacultyOpen] = useState(false);
  const [CollegeOpen, setCollegeOpen] = useState(false);
 

  const { pathname } = useLocation();
  useEffect(() => {
    setIsOpen(false);
    setAcademicsOpen(false);
    setDepartmentOpen(false);
    setUGOpen(false);
    setPGOpen(false);
    setAcademicsOpen(false);
    setCampusOpen(false);
    setFacultyOpen(false);
    setCollegeOpen(false);
    setResearchOpen(false);
  }, [pathname]);

  return (
    <nav className="sticky w-full h-auto top-0 z-50 bg-[#0B2E33] text-dark">
      <div className="max-w-7xl sm:px-6 lg:px-5 py-3 flex justify-between">
      <Link to="/" className="mx-4 md:flex-shrink-0 md:self-center">
        <img
          src={`${BASE}/arts_images/images/logo.jpg`} // Replace with the correct path to your logo image
          alt="Mass College Logo"
          className="md:h-14 h-10 hidden sm:block rounded-lg" // Adjust the size of your logo
        />
      </Link>

      <div className="hidden md:flex flex-1 flex-wrap gap-2 ml-8 font-semibold">
          <Link to="/" 
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            Home
          </Link>

          {/* Academics Dropdown */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Academics <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>

            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible  transition duration-300 p-2 min-w-[200px] z-20">
              <Link to="/academics/courselist" className="block px-4 py-2 hover:bg-[#B8E3E9]">Course</Link>
              <Link to="/academics/fees-structure" className="block px-4 py-2 hover:bg-[#B8E3E9]">Fees Structure</Link>
              <Link to="/academics/admission-procedure" className="block px-4 py-2 hover:bg-[#B8E3E9]">Admission Procedure</Link>
              <Link to="/academics/attendance" className="block px-4 py-2 hover:bg-[#B8E3E9]">Attendance</Link>
              <Link to="/academics/course-regulation" className="block px-4 py-2 hover:bg-[#B8E3E9]">Course Regulation</Link>
              <Link to="/academics/application-downloads" className="block px-4 py-2 hover:bg-[#B8E3E9]">Application Downloads</Link>
            </div>
          </div>

          {/* Department Dropdown */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Department <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>

            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-2 min-w-[160px] z-20">

              {/* UG Submenu */}
              <div className="relative group/ug">
                <button className="w-full text-left px-4 py-2 hover:bg-[#B8E3E9] flex justify-between items-center">
                  UG <ChevronRight size={14} />
                </button>

                <div className="absolute left-full top-0 ml-1 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover/ug:opacity-100 group-hover/ug:visible transition-all duration-300 min-w-[290px] z-30">
                <Link to="/department/ug/ba-english" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.A English Literature</Link>
                <Link to="/department/ug/ba-defence" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.A Defence and Strategic Studies</Link>
                <Link to="/department/ug/bcom" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Com</Link>        
                <Link to="/department/ug/bba" className="block px-4 py-2 hover:bg-[#B8E3E9]">BBA</Link>
                <Link to="/department/ug/bcom-ca" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Com CA</Link> 
                <Link to="/department/ug/bca" className="block px-4 py-2 hover:bg-[#B8E3E9]">BCA</Link>
                <Link to="/department/ug/bsc-chemistry" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Chemistry</Link>
                <Link to="/department/ug/bsc-bio-chemistry" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Bio-Chemistry</Link>
                <Link to="/department/ug/bsc-biotech" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Bio-Technology</Link>
                <Link to="/department/ug/bsc-micro" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Microbiology</Link>
                <Link to="/department/ug/bsc-mathematics" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Maths</Link>
                <Link to="/department/ug/bsc-physics" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Physics</Link>
                <Link to="/department/ug/bsc-computer-science" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Computer Science</Link>
                <Link to="/department/ug/bsc-software-development" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Software Development</Link>
                <Link to="/department/ug/bsc-information-technology" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Information Technology</Link>
                <Link to="/department/ug/bsc-ai" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc Artificial Intelligence & Machine Learning</Link>            
                </div>
              </div>

              {/* PG Submenu */}
              <div className="relative group/pg mt-1">
                <button className="w-full text-left px-4 py-2 hover:bg-[#B8E3E9] flex justify-between items-center">
                  PG <ChevronRight size={14} />
                </button>


                <div className="absolute left-full top-0 ml-1 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover/pg:opacity-100 group-hover/pg:visible transition-all duration-300 min-w-[250px] z-30">
                <Link to="/department/pg/mca" className="block px-4 py-2 hover:bg-[#B8E3E9]">MCA</Link>
                <Link to="/department/pg/mba" className="block px-4 py-2 hover:bg-[#B8E3E9]">MBA</Link>
                <Link to="/department/pg/mcom" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Com</Link>
                <Link to="/department/pg/mcom-ca" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Com CA</Link>
                <Link to="/department/pg/msc-computer-science" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Sc Computer Science</Link>
                <Link to="/department/pg/msc-biotech" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Sc Bio-Technology</Link>
                <Link to="/department/pg/msc-micro" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Sc Micro Biology</Link>
                <Link to="/department/pg/msc-chemistry" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Sc Chemistry</Link>
                <Link to="/department/pg/msc-mathematics" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Sc Mathematics</Link>
                <Link to="/department/pg/ma-english" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.A English</Link>
                </div>
              </div>

              {/* PG Submenu */}
              <div className="relative group/pg mt-1">
                <button className="w-full text-left px-4 py-2 hover:bg-[#B8E3E9] flex justify-between items-center">
                  Research <ChevronRight size={14} />
                </button>


                <div className="absolute left-full top-0 ml-1 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover/pg:opacity-100 group-hover/pg:visible transition-all duration-300 min-w-[250px] z-30">
                <Link to="/research/mphil-management" className="block px-4 py-2 hover:bg-[#B8E3E9]">M.Phil., Management</Link>
                <Link to="/research/phd-computer-science" className="block px-4 py-2 hover:bg-[#B8E3E9]">Ph.D., Computer Science</Link>
                <Link to="/research/phd-management" className="block px-4 py-2 hover:bg-[#B8E3E9]">Ph.D., Management</Link>
                <Link to="/research/phd-english" className="block px-4 py-2 hover:bg-[#B8E3E9]">Ph.D., English</Link>
                </div>
              </div>

            </div>
          </div>

          {/* Amenities Dropdown */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Amenities <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>
            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 p-2 min-w-[160px] z-20">
              <Link to="/amenities/library" className="block px-4 py-2 hover:bg-[#B8E3E9]">Library</Link>
              <Link to="/amenities/laboratory" className="block px-4 py-2 hover:bg-[#B8E3E9]">Laboratory</Link>
              <Link to="/amenities/transport" className="block px-4 py-2 hover:bg-[#B8E3E9]">Transportation</Link>
              <Link to="/amenities/xerox" className="block px-4 py-2 hover:bg-[#B8E3E9]">Xerox Centre</Link>
              <Link to="/amenities/ro" className="block px-4 py-2 hover:bg-[#B8E3E9]">RO Plant</Link>
              <Link to="/amenities/cafeteria" className="block px-4 py-2 hover:bg-[#B8E3E9]">Cafeteria</Link>
            </div>
          </div>


          {/* Campus Life Dropdown */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Campus Life <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>

            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 p-2 min-w-[160px] z-20">
              <Link to="/campus/alumni" className="block px-4 py-2 hover:bg-[#B8E3E9]">Alumni</Link>
              <Link to="/campus/grievances" className="block px-4 py-2 hover:bg-[#B8E3E9]">Grievances</Link>
              <Link to="/campus/committee" className="block px-4 py-2 hover:bg-[#B8E3E9]">Committee</Link>
              <Link to="/campus/social-welfare" className="block px-4 py-2 hover:bg-[#B8E3E9]">Social Welfare</Link>
              <Link to="/campus/scholarship" className="block px-4 py-2 hover:bg-[#B8E3E9]">Scholarship</Link>
              <Link to="/campus/sports" className="block px-4 py-2 hover:bg-[#B8E3E9]">Sports</Link>
            </div>
          </div>

          <Link to="/placement" 
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            Placements
          </Link>
          <Link to="/govt-orders" 
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            Govt Orders
          </Link>
          <Link to="/gallery"
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            Gallery
            </Link>
          <Link to="/rd" 
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            R & D
          </Link>
          {/* Staff */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Faculty <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>

            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 p-2 min-w-[160px] z-20">
              <Link to="/principal" className="block px-4 py-2 hover:bg-[#B8E3E9]">Principal's MSG</Link>
              <Link to="/faculty" className="block px-4 py-2 hover:bg-[#B8E3E9]">Faculty & Staff</Link>
            </div>
          </div>
          <Link to="/events" 
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500">
            Events
          </Link>

          {/* Colleges Dropdown */}
          <div className="relative group">
          <button
            className="bg-[0B2E33] hover:bg-[#4F7C82] text-white flex items-center gap-1 md:h-8 md:px-3 px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500"
            aria-expanded="false"
          >
            Colleges <ChevronDown size={18} className="transition-transform duration-300 group-hover:rotate-180" />
          </button>
            <div className="absolute left-0 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 p-2 min-w-[160px] z-20">
              <Link to="#" className="block px-4 py-2 hover:bg-[#B8E3E9]">Polytechnic</Link>
              <Link to="#" className="block px-4 py-2 hover:bg-[#B8E3E9]">Education</Link>
              <Link to="#" className="block px-4 py-2 hover:bg-[#B8E3E9]">B.Sc., B.Ed.,</Link>
            </div>
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link to="/contactus">
              <Motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px #B8E3E9" }}
                whileTap={{ scale: 0.9 }}
                className="relative flex items-center gap-2 md:h-8 md:px-3 px-4 py-2 rounded-lg shadow-md hover:shadow-lg text-[#0B2E33] font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#B8E3E9] 
                  bg-gradient-to-r from-[#57C785] to-[#EDDD53] hover:from-[#EDDD53] hover:to-[#57C785]"
              >
                <span className="relative z-10">Contact</span>
                <span className="absolute inset-0 bg-white opacity-10 blur-sm rounded-lg pointer-events-none"></span>
              </Motion.button>
            </Link>
          </Motion.div>

          {/* <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link to="/payment">
              <Motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px #B8E3E9" }}
                whileTap={{ scale: 0.9 }}
                className="relative flex items-center gap-2 md:h-8 md:px-3 px-4 py-2 rounded-lg shadow-md hover:shadow-lg text-[#0B2E33] font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#B8E3E9] 
                  bg-gradient-to-r from-[#57C785] to-[#EDDD53] hover:from-[#EDDD53] hover:to-[#57C785]"
              >
                <span className="relative z-10">Fee Payment</span>
                <span className="absolute inset-0 bg-white opacity-10 blur-sm rounded-lg pointer-events-none"></span>
              </Motion.button>
            </Link>
          </Motion.div>
          */}

        </div>

        <button className="md:hidden mr-3 bg-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>


      {/* Mobile Dropdown */}


      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="md:hidden bg-[#0B2E33] font-bold px-4 overflow-hidden"
          >
            <div className="flex flex-col py-2 text-white">
              <Link to="/" className="py-2 border-b border-white">Home</Link>
              
              {/* Academics Dropdown */}
              <div className="border-b border-white">
                <button
                  onClick={() => setAcademicsOpen(!AcademicsOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Academics
                  <ChevronDown className={`transition-transform ${AcademicsOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {AcademicsOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-black pl-2"
                    >

                      <Link to="/academics/courselist" className="block bg-[#B8E3E9] px-2 py-2">Course</Link>
                      <Link to="/academics/fees-structure" className="block bg-[#B8E3E9] px-2 py-2">Fees Structure</Link>
                      <Link to="/academics/admission-procedure" className="block bg-[#B8E3E9] px-2 py-2">Admission Procedure</Link>
                      <Link to="/academics/attendance" className="block bg-[#B8E3E9] px-2 py-2">Attendance</Link>
                      <Link to="/academics/course-regulation" className="block bg-[#B8E3E9] px-2 py-2">Course Regulation</Link>
                      <Link to="/academics/application-downloads" className="block bg-[#B8E3E9] px-2 py-2">Application Downloads</Link>
                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>

              {/* Department Dropdown */}
              <div className="border-b border-white">
                <button
                  onClick={() => setDepartmentOpen(!DepartmentOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Department
                  <ChevronDown className={`transition-transform ${DepartmentOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {DepartmentOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-white pl-2"
                    >

                      {/* Cloud Sub-dropdown */}
                      <div className="pt-2">
                        <button
                          onClick={() => setUGOpen(!UGOpen)}
                          className="w-full flex justify-between items-center text-left py-2 px-2 text-black bg-[#B8E3E9]"
                        >
                          UG
                          <ChevronDown className={`transition-transform ${UGOpen ? 'rotate-180' : ''}`} size={16} />
                        </button>
                        <AnimatePresence initial={false}>
                          {UGOpen && (
                            <Motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.1 }}
                              className="overflow-hidden pl-4"
                            >
                            <Link to="/department/ug/ba-english" className="block bg-black px-2 py-1">B.A. English</Link>
                            <Link to="/department/ug/ba-defence" className="block bg-black px-2 py-1">B.A. Defence</Link>
                            <Link to="/department/ug/bsc-mathematics" className="block bg-black px-2 py-1">B.Sc. Mathematics</Link>
                            <Link to="/department/ug/bsc-chemistry" className="block bg-black px-2 py-1">B.Sc. Chemistry</Link>
                            <Link to="/department/ug/bsc-micro" className="block bg-black px-2 py-1">B.Sc. Microbiology</Link>
                            <Link to="/department/ug/bsc-biotech" className="block bg-black px-2 py-1">B.Sc. Bio-Technology</Link>
                            <Link to="/department/ug/bsc-bio-chemistry" className="block bg-black px-2 py-1">B.Sc. Bio-Chemistry</Link>
                            <Link to="/department/ug/bsc-information-technology" className="block bg-black px-2 py-1">B.Sc. Information Technology</Link>
                            <Link to="/department/ug/bsc-computer-science" className="block bg-black px-2 py-1">B.Sc. Computer Science</Link>
                            <Link to="/department/ug/bsc-software-development" className="block bg-black px-2 py-1">B.Sc. Software Development</Link>
                            <Link to="/department/ug/bsc-ai" className="block bg-black px-2 py-1">B.Sc. Artificial Intelligence & Machine Learning</Link>
                            <Link to="/department/ug/bca" className="block bg-black px-2 py-1">BCA</Link>
                            <Link to="/department/ug/bba" className="block bg-black px-2 py-1">BBA</Link>
                            <Link to="/department/ug/bcom-ca" className="block bg-black px-2 py-1">B.Com CA</Link>
                            <Link to="/department/ug/bcom" className="block bg-black px-2 py-1">B.Com</Link>
                            <Link to="/department/ug/bsc-physics" className="block bg-black px-2 py-1">B.Sc. Physics</Link>
                            </Motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="">
                        <button
                          onClick={() => setPGOpen(!PGOpen)}
                          className="w-full flex justify-between items-center text-left text-black bg-[#B8E3E9] py-2 px-2"
                        >
                          PG
                          <ChevronDown className={`transition-transform ${PGOpen ? 'rotate-180' : ''}`} size={16} />
                        </button>
                        <AnimatePresence initial={false}>
                          {PGOpen && (
                            <Motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.1 }}
                              className="overflow-hidden pl-4"
                            >
                            <Link to="/department/pg/mca" className="block bg-black px-2 py-1">MCA</Link>
                            <Link to="/department/pg/mba" className="block bg-black px-2 py-1">MBA</Link>
                            <Link to="/department/pg/mcom" className="block bg-black px-2 py-1">M.Com</Link>
                            <Link to="/department/pg/mcom-ca" className="block bg-black px-2 py-1">M.Com CA</Link>
                            <Link to="/department/pg/msc-computer-science" className="block bg-black px-2 py-1">M.Sc. Computer Science</Link>
                            <Link to="/department/pg/msc-biotech" className="block bg-black px-2 py-1">M.Sc. Bio-Technology</Link>
                            <Link to="/department/pg/msc-micro" className="block bg-black px-2 py-1">M.Sc. Micro Biology</Link>
                            <Link to="/department/pg/msc-chemistry" className="block bg-black px-2 py-1">M.Sc. Chemistry</Link>
                            <Link to="/department/pg/msc-mathematics" className="block bg-black px-2 py-1">M.Sc. Mathematics</Link>
                            <Link to="/department/pg/ma-english" className="block bg-black px-2 py-1">M.A. English</Link>
                            </Motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="">
                        <button
                          onClick={() => setResearchOpen(!ResearchOpen)}
                          className="w-full flex justify-between items-center text-left text-black bg-[#B8E3E9] py-2 px-2"
                        >
                          Research
                          <ChevronDown className={`transition-transform ${ResearchOpen ? 'rotate-180' : ''}`} size={16} />
                        </button>
                        <AnimatePresence initial={false}>
                          {ResearchOpen && (
                            <Motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.1 }}
                              className="overflow-hidden pl-4"
                            >
                            <Link to="/research/mphil-management" className="block bg-black px-2 py-1">M.Phil., Management</Link>
                            <Link to="/research/phd-computer-science" className="block bg-black px-2 py-1">Ph.D., Computer Science</Link>
                            <Link to="/research/phd-management" className="block bg-black px-2 py-1">Ph.D., Management</Link>
                            <Link to="/research/phd-english" className="block bg-black px-2 py-1">Ph.D., English</Link>
                            </Motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>

              {/* Amenities Dropdown */}
              <div className="border-b border-white">
                <button
                  onClick={() => setAmenitiesOpen(!AmenitiesOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Amenities
                  <ChevronDown className={`transition-transform ${AmenitiesOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {AmenitiesOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-black pl-2"
                    >

                      <Link to="/amenities/library" className="block bg-[#B8E3E9] px-2 py-2">Library</Link>
                      <Link to="/amenities/laboratory" className="block bg-[#B8E3E9] px-2 py-2">Laboratory</Link>
                      <Link to="/amenities/transport" className="block bg-[#B8E3E9] px-2 py-2">Transportation</Link>
                      <Link to="/amenities/xerox" className="block bg-[#B8E3E9] px-2 py-2">Xerox Centre</Link>
                      <Link to="/amenities/ro" className="block bg-[#B8E3E9] px-2 py-2">RO Plant</Link>
                      <Link to="/amenities/cafeteria" className="block bg-[#B8E3E9] px-2 py-2">Cafeteria</Link>
                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>

                {/* Campus Life Dropdown */}
                <div className="border-b border-white">
                <button
                  onClick={() => setCampusOpen(!CampusOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Campus Life
                  <ChevronDown className={`transition-transform ${CampusOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {CampusOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-black pl-2"
                    >

                      <Link to="/campus/alumni" className="block bg-[#B8E3E9] px-2 py-2">Alumni</Link>
                      <Link to="/campus/grievances" className="block bg-[#B8E3E9] px-2 py-2">Grievances</Link>
                      <Link to="/campus/committee" className="block bg-[#B8E3E9] px-2 py-2">Committee</Link>
                      <Link to="/campus/social-welfare" className="block bg-[#B8E3E9] px-2 py-2">Social Welfare</Link>
                      <Link to="/campus/scholarship" className="block bg-[#B8E3E9] px-2 py-2">Scholarship</Link>
                      <Link to="/campus/sports" className="block bg-[#B8E3E9] px-2 py-2">Sports</Link>
                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>

              <Link to="/placement" className="py-2 border-b border-white">Placements</Link>
              <Link to="/govt-orders" className="py-2 border-b border-white">Govt Orders</Link>
              <Link to="/gallery" className="py-2 border-b border-white">Gallery</Link>
              <Link to="/rd" className="py-2 border-b border-white">R & D</Link>
              {/* Staffs Dropdown */}
                <div className="border-b border-white">
                <button
                  onClick={() => setFacultyOpen(!FacultyOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Faculty
                  <ChevronDown className={`transition-transform ${FacultyOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {FacultyOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-black pl-2"
                    >

                      <Link to="/principal" className="block bg-[#B8E3E9] px-2 py-2">Principal's MSG</Link>
                      <Link to="/faculty" className="block bg-[#B8E3E9] px-2 py-2">Faculty & Staff</Link>
                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>

              <Link to="/events" className="py-2 border-b border-white">Events</Link>
              <Link to="/contactus" className="py-2 border-b border-white">Contact Us</Link>
              
              {/* Colleges Dropdown */}
                <div className="border-b border-white">
                <button
                  onClick={() => setCollegeOpen(!CollegeOpen)}
                  className="w-full flex justify-between items-center text-left py-2"
                >
                  Colleges
                  <ChevronDown className={`transition-transform ${CollegeOpen ? 'rotate-180' : ''}`} size={18} />
                </button>
                <AnimatePresence initial={false}>
                  {CollegeOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="overflow-hidden text-sm text-black pl-2"
                    >

                      <Link to="#" className="block bg-[#B8E3E9] px-2 py-2">Polytechnic</Link>
                      <Link to="#" className="block bg-[#B8E3E9] px-2 py-2">Education</Link>
                      <Link to="#" className="block bg-[#B8E3E9] px-2 py-2">B.Sc., B.Ed.,</Link>
                    </Motion.div>
                  )}
                </AnimatePresence>  
              </div>
              
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
