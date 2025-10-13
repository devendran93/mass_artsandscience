import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const BASE = "/mass_artsandscience";

const Event = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
    id: 41,
    name: "Independence Day - Flag Hoisting",
    department: "",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-08-15",
    images: [
      "/arts_images/events/2025independenceday1.jpg",
    ],
    description:
      "மாஸ் கலை மற்றும் அறிவியல் கல்லூரியின் சார்பாக எனது கல்லூரியில் இன்று காலை ஏழு முப்பது மணி அளவில் சுதந்திர தினத்தை முன்னிட்டு கொடியேற்றம் நடைபெற்றது.நமது தேசியக் கொடியை லயன்ஸ் கிளப் தலைவர் அவர்கள் சிறப்பு விருந்தினராக கலந்து கொண்டு கொடியை ஏற்றினார்.எமது கல்லூரியின் முதல்வர். முனைவர். க. சரவணன் அய்யா அவர்கள், சிறப்புரை  ஆற்றினார். அதனை தொடர்ந்து எமது கல்லூரியில் பணிபுரியும் துப்புரவு தொழிலாளர்களுக்குபுத்தாடை வழங்கினார்கள். அதனை தொடர்ந்து மாணவ மாணவிகளுக்கு சாலை விதிகளின்  வழிமுறைகள் பற்றிய விழிப்புணர்வும் மேலும் தலைக்கவசம் அணிதல் வேண்டும்  விழிப்புணர்வையும் வழங்கினார். அதனை தொடர்ந்து எமது கல்லூரி நாட்டு நலப்பணித் திட்ட  மாணவர்களுக்கு தலைக்கவசம் வழங்கினார்கள்.",
    },
    {
    id: 40,
    name: "Red Ribbon Club (RRC) - Quiz Competition",
    department: "",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-08-12",
    images: [
      "/arts_images/events/rrcquiz1.jpg",
    ],
    description:
      "The Red Ribbon Club (RRC) of our institution conducted a State Level Quiz Competition on 12 August 2025, from *12:00 pm to 1:00 pm. The event saw enthusiastic student participation and was conducted successfully with great cooperation and support. We thank all the Heads of Departments, staff members, and students for their involvement, and extend our gratitude to our respected Principal for granting permission and encouragement. We were also honoured by the visit of Mr. Deivanesan from Pateeshwaram Hospital and Mr. Baskar from Kumbakonam Municipality, whose presence motivated the participants.",
    },
    {
    id: 39,
    name: "போதைப் பழக்கத்திற்கு எதிரான உறுதிமொழி",
    department: "",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-08-11",
    images: [
      "/arts_images/events/drugpledge1.jpg",
      "/arts_images/events/drugpledge2.jpg",
      "/arts_images/events/drugpledge3.jpg",
      "/arts_images/events/drugpledge4.jpg",
    ],
    description:
      "கும்பகோணம் மாஸ் கலை மற்றும் அறிவியல் கல்லூரியில், மாணவர்களும் ஆசிரியர்களும் ஒன்று கூடி போதைப் பழக்கத்திற்கு எதிரான உறுதிமொழி எடுத்தனர். இந்நிகழ்வு, போதைப் பொருட்களின் தீமைகள் குறித்து விழிப்புணர்வை ஏற்படுத்தி, போதை இல்லாத சமூகத்தை உருவாக்கும் நோக்கத்துடன் நடத்தப்பட்டது.",
    },
    {
    id: 38,
    name: "Rally Program at Kumbakonam",
    department: "",
    venue: "Mahamahakulam to Gandhi Park, Kumbakonam",
    date: "2025-08-11",
    images: [
      "/arts_images/events/rallyprogram1.jpg",
      "/arts_images/events/rallyprogram2.jpg",
      "/arts_images/events/rallyprogram3.jpg",
    ],
    description:
      "This rally aims to raise public awareness on key social issues and inspire community participation in positive change. Participants will march through designated routes in Kumbakonam, carrying messages that promote awareness, unity, and social responsibility."
    },
    {
    id: 37,
    name: "International Conference – Idhaya College for Women",
    department: "Management Studies",
    venue: "Idhaya College for Women, Kumbakonam",
    date: "2025-08-08",
    images: [
      "/arts_images/events/idhayainternational1.jpg",
      "/arts_images/events/idhayainternational2.jpg",
      "/arts_images/events/idhayainternational3.jpg",
    ],
    description:
      "On August 8, 2025, thirty-one of our students actively participated in the International Conference organized by Idhaya College for Women. The event provided them with an opportunity to present their ideas, engage with experts, and gain valuable exposure to global academic and research perspectives."
    },
    {
    id: 36,
    name: "Corporate Walk - 2025",
    department: "",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-07-18",
    images: [
      "/arts_images/events/corporatewalk1.jpg",
    ],
    description:
      ""
    },
    {
    id: 35,
    name: "Mehanti Compete - 2025",
    department: "",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-07-18",
    images: [
      "/arts_images/events/mehanti1.jpg",
      "/arts_images/events/mehanti2.jpg",
      "/arts_images/events/mehanti3.jpg",
      "/arts_images/events/mehanti4.jpg",
    ],
    description:
      "Our college conducted a mehanti competetion for Arts and science Girls."
    },
    {
    id: 34,
    name: "NSS - Program",
    department: "",
    venue: "Sastra College, Kumbakonam",
    date: "2025-07-26",
    images: [
      "/arts_images/events/nssprogram1.jpg",
    ],
    description:
      "சாஸ்தரா நகர் நிலை பல்கலைக்கழக நாட்டு நலப்பணித் திட்ட குழுமமும், சோழமண்டல விவசாய குழுமமும், இணைந்து பாரம்பரிய உணவு முறைகளின் பயன்பாடுகள் குறித்த கருத்தரங்கம் பயிற்சி பட்டறை இன்று சாஸ்திரா பல்கலைக்கழகத்தில் நடைபெற்றது. இதில் எமது கல்லூரியின் நாட்டு நலப்பணித் திட்ட மாணவ மாணவிகள் மற்றும் உயிர் அறிவியல் துறையைச் சார்ந்த மாணவிகள் பங்கேற்றனர். அனைத்து மாணவ மாணவிகளுக்கும் சான்றிதழ்கள் வழங்கப்பட்டது. இதனை தொடர்ந்து இன்று மதியம் நான்கு மணி அளவில் கார்கில் போரில் உயிரிழந்த ராணுவ வீரர்களுக்கு மரியாதை செலுத்தும் விதமாக அமைதி பேரணி மகாமகம் குளத்தில் இருந்து, சரஸ்வதி பாடசாலை உயர்நிலைப் பள்ளி வரை நடைபெற்றது. இதிலும் எம் கல்லூரி நாட்டு நலப்பணித்திட்ட மாணவ மாணவிகள்  கலந்து கொண்டனர்."
    },
    {
    id: 33,
    name: "Farewell Function",
    department: "MBA",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-04-08",
    images: [
      "/arts_images/events/farewellmba1.jpg",
    ],
    description:
      "The Marketing Club is hosting a heartfelt Farewell Function to bid adieu to our graduating batch. Join us as we celebrate their journey, cherish the memories, and send them off with best wishes for the exciting path ahead."
    },
    {
      id: 32,
      name: "Cultural Meet",
      department: "BBA, B.Com, B.Com(CA)",
      venue: "M.A.S.Subbaiah Auditorium",
      date: "2025-03-04",
      images: [
        "/arts_images/events/management1.jpg", 
        "/arts_images/events/management2.jpg",
        "/arts_images/events/management3.jpg", 
        "/arts_images/events/management4.jpg"
    ],
      description:
        "A One Day International Level Cultural Meet.",
    },
    {
    id: 31,
    name: "Industrial Visit",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-04-26",
    images: [
      "/arts_images/events/industrialvisit1.jpg",
      "/arts_images/events/industrialvisit2.jpg",
      "/arts_images/events/industrialvisit3.jpg",
    ],
    description:
      "To expose postgraduate students to real-world industrial applications in the field of food science and biotechnology, bridging academic knowledge with practical insight in Indian Institute of Food Science & Technology"
    },
    {
    id: 30,
    name: "Rajiv Gandhi Centre for Aquaculture",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2025-03-27",
    images: [
      "/arts_images/events/rajiv1.jpg",
      "/arts_images/events/rajiv2.jpg"
    ],
    description:
      "To provide postgraduate students with field-level exposure and experiential learning in practices, focusing on sustainable technologies and real-time techniques."
    },
    {
      id: 29,
      name: "Management Meet",
      department: "B.Com CA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2025-03-04",
      images: [
        "/arts_images/events/meet1.jpg", 
        "/arts_images/events/meet2.jpg",
      ],
      description:
        "",
    },
    {
      id: 28,
      name: "Fresher Day",
      department: "B.Com CA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2025-03-04",
      images: [
        "/arts_images/events/freshersday1.jpg", 
        "/arts_images/events/freshersday2.jpg",
      ],
      description:
        "",
    },
    {
      id: 27,
      name: "M-Explore 2025",
      department: "Commerce",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2025-03-04",
      images: [
        "/arts_images/events/mexplore1.jpg", 
        "/arts_images/events/mexplore2.jpg",
      ],
      description:
        "Our Department Students Participated in our College event on ‘National Science Day’ Event.",
    },
    {
      id: 26,
      name: "Senkamalathyar College",
      department: "Commerce",
      venue: "Senkamalathyar College, Thanjavur",
      date: "2025-01-25",
      images: [
        "/arts_images/events/senkamalathyar1.jpg", 
        "/arts_images/events/senkamalathyar2.jpg",
      ],
      description:
        "Our Department  Students are participated in Various Event from Senkamalathyar College Thanjavur.",
    },
    {
      id: 25,
      name: "Vivekananda College for Women, Sirkali",
      department: "Commerce",
      venue: "Vivekananda College for Women, Sirkali",
      date: "2025-02-26",
      images: [
        "/arts_images/events/vivekananda1.jpg", 
      ],
      description:
        "In Vivekananda College for Women Sirkali, Our Department PG students are participated and received certificate in international conference.",
    },
    {
      id: 24,
      name: "National Science Day",
      department: "CS",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2025-02-28",
      images: [
        "/arts_images/events/scienceday1.jpg", 
        "/arts_images/events/scienceday2.jpg",
        "/arts_images/events/scienceday3.jpg",
        "/arts_images/events/scienceday4.jpg"
      ],
      description:
        "Our Department Students Participated in our College event on ‘National Science Day’ Event.",
    },
    {
      id: 23,
      name: "Tamil University",
      department: "CS",
      venue: "Tamil University, Thanjavur",
      date: "2025-02-27",
      images: [
        "/arts_images/events/tamil1.jpg", 
        "/arts_images/events/tamil2.jpg",
        "/arts_images/events/tamil3.jpg"
      ],
      description:
        "Our Department students are participated and won the medals, received certificate from Inter-College Event.",
    },
    {
      id: 22,
      name: "4th International Conference",
      department: "CS",
      venue: "Idhaya College for Women, Kumbakonam",
      date: "2025-02-18",
      images: [
        "/arts_images/events/conference1.jpg", 
        "/arts_images/events/conference2.jpg",
        "/arts_images/events/conference3.jpg"
      ],
      description:
        "Our Department students are participated and won the medals, received certificate from Inter-College Event.",
    },
    {
      id: 21,
      name: "Inter College Event",
      department: "CS",
      venue: "Annai College of Arts & Science, Kumbakonam",
      date: "2025-02-21",
      images: [
        "/arts_images/events/intercollege1.jpg", 
        "/arts_images/events/intercollege2.jpg",
        "/arts_images/events/intercollege3.jpg",
        "/arts_images/events/intercollege4.jpg",
      ],
      description:
        "Our Department students are participated and won the medals, received certificate from Inter-College Event .",
    },
    {
      id: 20,
      name: "Motivational Speech by Ms. Ramya Ragavan",
      department: "MBA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2024-07-20",
      images: [
        "/arts_images/events/motivation1.jpg", 
      ],
      description:
        "The Marketing Club proudly presents an inspiring session with Ms. Ramya Ragavan, renowned for her impactful talks on personal growth, leadership, and success mindset.",
    },
    {
      id: 19,
      name: "Quiz Competition – Organized by the Marketing Club",
      department: "MBA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2024-08-02",
      images: [
        "/arts_images/events/quiz1.jpg", 
      ],
      description:
        "The Marketing Club is hosting an exciting Quiz Competition designed to test your knowledge, quick thinking, and marketing savvy. Compete in teams or individually, tackle challenging questions, and stand a chance to win attractive prizes.",
    },
    {
      id: 18,
      name: "Product Launch",
      department: "MBA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2024-08-09",
      images: [
        "/arts_images/events/productlaunch1.jpg", 
      ],
      description:
        "Latest innovation in an exclusive Product Launch Event. Be among the first to witness the reveal, explore the features, and experience the vision behind our new creation.",
    },
    {
      id: 17,
      name: "Group Discussion",
      department: "MBA",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "2024-07-05",
      images: [
        "/arts_images/events/gd1.jpg", 
      ],
      description:
        "The Marketing Club invites you to take part in an interactive Group Discussion where ideas meet perspectives. This session will help you sharpen your communication, critical thinking, and teamwork skills while discussing trending topics and real-world issues.",
    },
    {
      id: 16,
      name: "Career Carnival: A Festival of Future",
      department: "CS",
      venue: "Periyar Maniammai Institute of Science and Technology, Thanjavur",
      date: "2024-03-01",
      images: [
        "/arts_images/events/careercarnival1.jpg", 
        "/arts_images/events/careercarnival2.jpg",
        "/arts_images/events/careercarnival3.jpg"
      ],
      description:
        "17 students from Department of Computer Science participated in the competition and did their best. And we are glad to announce that I. AJAY from II BCA won the First prize in Macro photography.",
    },
    {
    id: 15,
    name: "Current Trends in Research and Entrepreneurship",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2024-07-18",
    images: [
      "/arts_images/events/currenttrends1.jpg",
      "/arts_images/events/currenttrends2.jpg"
    ],
    description:
      "To enlighten students and young researchers on emerging trends in scientific research and entrepreneurial ventures, and to bridge the gap between academia and industry innovation."
    },
    {
    id: 14,
    name: "CHEM EXPO 2K24",
    department: "Chemistry",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2024-07-16",
    images: [
      "/arts_images/events/chemexpo1.jpg",
      "/arts_images/events/chemexpo2.jpg"
    ],
    description:
      "CHEM EXPO 2K24 is a flagship event of the Chemistry Department showcasing innovative experiments, creative projects, and scientific demonstrations. The expo aims to spark curiosity, promote practical learning, and highlight the real-world applications of chemistry through interactive displays, workshops, and student-led innovations."
    },
    {
    id: 13,
    name: "Farewell Party Celebration",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2024-03-20",
    images: [
      "/arts_images/events/farewelllifescience1.jpg",
      "/arts_images/events/farewelllifescience2.jpg"
    ],
    description:
      "The P.G. Department of Life Science hosted a heartfelt farewell party on 20th March 2024 to bid adieu to the outgoing batch of postgraduate students. The event was filled with emotion, laughter, and memories, as students and faculty came together to celebrate the journey and achievements of the graduating class."
    },
    {
    id: 12,
    name: "Workshop on Laboratory Experiments",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2024-04-05",
    images: [
      "/arts_images/events/workshop1.jpg",
      "/arts_images/events/workshop2.jpg"
    ],
    description:
      "To enhance practical knowledge and laboratory skills among students by providing hands-on experience with advanced diagnostic techniques and lab procedures commonly used in clinical settings."
    },
    {
    id: 11,
    name: "Anti-ragging Awareness Programme",
    department: "General",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2024-04-08",
    images: [
      "/arts_images/events/antiragging1.jpg",
      "/arts_images/events/antiragging2.jpg",
    ],
    description:
      "Our institution regularly conducts Anti-Ragging Awareness Programmes to sensitize students—especially freshers and seniors—about the ill effects of ragging. These sessions are aimed at fostering a sense of mutual respect, discipline, and empathy."
    },
    {
      id: 10,
      name: "Idhaya College For women, Kumbakonam",
      department: "Commerce",
      venue: "Idhaya College For women, Kumbakonam",
      date: "2024-10-09",
      images: [
        "/arts_images/events/idhaya1.jpg", 
      ],
      description:
        "Our Department  Students are participated in Inter college competition and received medals and certificate for various event from  Idhaya college.",
    },
    {
      id: 9,
      name: "Network Security Seminar",
      department: "CS",
      venue: "M.A.S.Subbaiah Auditorium",
      date: "2024-03-04",
      images: [
        "/arts_images/events/networksecurity1.jpg", 
        "/arts_images/events/networksecurity2.jpg",
        "/arts_images/events/networksecurity3.jpg"
      ],
      description:
        "Department of Computer Application has organized one day Seminar on Network Security and successfully conducted the event.",
    },
    {
      id: 8,
      name: "Phyto-Chemical Studies and Their Applications",
      department: "Chemistry",
      venue: "M.A.S.Subbaiah Auditorium",
      date: "2024-02-24",
      images: [
        "/arts_images/events/phyto1.jpg", 
        "/arts_images/events/phyto2.jpg",
        "/arts_images/events/phyto3.jpg"
      ],
      description:
        "This event highlights the study of naturally occurring chemical compounds in plants and their wide range of applications in medicine, agriculture, and industry. It will cover extraction methods, analytical techniques, and real-world uses of phytochemicals in developing sustainable and health-promoting solutions.",
    },
    {
      id: 7,
      name: "Techno Exhibit 2K24",
      department: "CS",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "02.09.2024 – 03.09.2024",
      images: [
        "/arts_images/events/techno1.jpg", 
        "/arts_images/events/techno2.jpg",
        "/arts_images/events/techno3.jpg",
        "/arts_images/events/techno4.jpg", 
        "/arts_images/events/techno5.jpg",
        "/arts_images/events/techno6.jpg",
        "/arts_images/events/techno7.jpg"
      ],
      description:
        "PG DEPARTMENTNOF COMPUTER APPLICATION organize the programme on the title ‘TECHNO EXHIBITS 2K24’",
    },
    {
      id: 7,
      name: "Building Prototype of the Police Station, Cholapuram",
      department: "Defence and Strategic Studies",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "03.11.2023",
      images: [
        "/arts_images/events/police1.jpg", 
      ],
      description:
        "Department of Defence and Strategic Studies Students designed a Building Prototype of the Police Station, Cholapuram.",
    },
    {
      id: 7,
      name: "Debate about Ruling and Opposition Party",
      department: "Defence and Strategic Studies",
      venue: "Mass College of Arts & Science, Kumbakonam",
      date: "01.11.2023",
      images: [
        "/arts_images/events/debate1.jpg", 
      ],
      description:
        "PG DEPARTMENTNOF COMPUTER APPLICATION organize the programme on the title ‘TECHNO EXHIBITS 2K24’",
    },
    {
    id: 6,
    name: "State Level Seminar on Entrepreneurship Programme in Life Sciences",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2023-10-06",
    images: [
      "/arts_images/events/entrepreneurship1.jpg",
      "/arts_images/events/entrepreneurship2.jpg",
    ],
    description:
      "To encourage students and young researchers in Life Sciences to explore entrepreneurial opportunities and innovations that contribute to health, agriculture, biotechnology, and sustainable development."
    },
    {
    id: 5,
    name: "One-Day Hands-On Training Workshop",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2023-07-16",
    images: [
      "/arts_images/events/oneday1.jpg",
      "/arts_images/events/oneday2.jpg"
    ],
    description:
      "To provide experiential learning opportunities and skill enhancement in core life science techniques, enabling students to bridge the gap between theoretical knowledge and laboratory application."
    },
    {
    id: 4,
    name: "Female Empowerment Movement of India – by Femi Healthcare",
    department: "Chemistry",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2023-08-11",
    images: [
      "/arts_images/events/female1.jpg",
      "/arts_images/events/female2.jpg"
    ],
    description:
      "This event focuses on promoting women’s health, education, and leadership opportunities across India. Organized by Femi Healthcare, the program will feature inspiring talks, awareness sessions, and interactive discussions aimed at empowering women to achieve their fullest potential, both personally and professionally."
    },
    {
    id: 3,
    name: "Bioolympiad 2022",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2022-10-10",
    images: [
      "/arts_images/events/bioolympiad1.jpg",
      "/arts_images/events/bioolympiad2.jpg"
    ],
    description:
      "The Bioolympiad, held on 10th October 2022, was an intellectually stimulating event designed to encourage and assess the scientific aptitude and subject knowledge of undergraduate and postgraduate students in the field of Life Sciences."
    },
    {
    id: 2,
    name: "Tasty Terrace 2022",
    department: "Life Science",
    venue: "Mass College of Arts & Science, Kumbakonam",
    date: "2022-03-25",
    images: [
      "/arts_images/events/tastyterrace1.jpg"
    ],
    description:
      "The “Tasty Terrace 2022” was a fun-filled food fest organized by students under the guidance of the Department of Life Science. The terrace was transformed into a vibrant food court featuring a variety of stalls offering traditional and innovative dishes."
    },
    {
      id: 1,
      name: "Emerging Trends in Crystal Growth and Chemi-Informatics",
      department: "Chemistry",
      venue: "M.A.S.Subbaiah Auditorium",
      date: "2017-08-24",
      images: [
        "/arts_images/events/emerging1.jpg", 
        "/arts_images/events/emerging2.jpg",
        "/arts_images/events/emerging3.jpg", 
        "/arts_images/events/emerging4.jpg",
        "/arts_images/events/emerging5.jpg", 
        "/arts_images/events/emerging6.jpg",
        "/arts_images/events/emerging7.jpg", 
        "/arts_images/events/emerging8.jpg"
    ],
      description:
        "This session will explore the latest advancements in crystal growth techniques and the rapidly evolving field of chemi-informatics. Participants will gain insights into cutting-edge research, practical applications in material science, and the role of data-driven approaches in chemical analysis and innovation.",
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">

      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
          <h1 className="text-4xl font-bold text-center">Events </h1>
       </div>

      {/* Responsive Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white  border border-fuchsia-600 shadow rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all"
            onClick={() => setSelectedEvent(event)}
          >
            <img
              src={`${BASE}${event.images[0]}`}
              alt={event.name}
              className="w-full h-48 object-cover sm:h-40"
            />
            <div className="p-4">
              <h2 className="text-lg md:text-xl font-bold text-sky-700">
                {event.name}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Department:</strong> {event.department}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Venue:</strong> {event.venue}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Date:</strong> {event.date}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-4">
          <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg overflow-hidden relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-2 right-4 text-black hover:text-red-600 text-3xl font-bold z-50"
            >
              &times;
            </button>

            {/* Image Slider */}
            <Swiper
              navigation
              modules={[Navigation]}
              className="w-full h-[200px] sm:h-[300px] md:h-[400px]"
            >
              {selectedEvent.images.map((src, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={`${BASE}${src}`}
                    alt={`Slide ${idx}`}
                    className="justify-self-center w-auto h-auto object-contain"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Event Details */}
            <div className="p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold text-sky-700 mb-2">
                {selectedEvent.name}
              </h2>
              <p className="text-sm md:text-base text-gray-700 whitespace-pre-line">
                {selectedEvent.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Event;
