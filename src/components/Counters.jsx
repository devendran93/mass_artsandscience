import CountUp from "react-countup";
import { useEffect, useState } from "react";
import { motion as Motion } from 'framer-motion';
import { useInView } from "react-intersection-observer";
import { FaChalkboardTeacher, FaUserGraduate, FaBook, FaUsers } from "react-icons/fa";

export default function Counters() {
  const [startCount, setStartCount] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      setStartCount(true);
    }
  }, [inView]);

  const stats = [
    { label: "Staff", value: 150, icon: <FaChalkboardTeacher size={50} className="text-[#0B2E33]" /> },
    { label: "Students", value: 32350, icon: <FaUserGraduate size={50} className="text-[#0B2E33]" /> },
    { label: "Courses", value: 19, icon: <FaBook size={50} className="text-[#0B2E33]" /> },
    { label: "Alumni", value: 3377, icon: <FaUsers size={50} className="text-[#0B2E33]" /> },
  ];

  return (
    <section ref={ref} className="w-full bg-gray-100  text-[#0B2E33] py-16">
      <div className="max-w-6xl mx-auto text-center">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 px-6">
          {stats.map((stat, index) => (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-[#B8E3E9] p-8 rounded-xl shadow-xl flex flex-col items-center space-y-4 transform hover:scale-105 transition duration-300"
            >
              {stat.icon}
              <h3 className="text-5xl font-extrabold text-[B8E3E9]">
                {startCount && <CountUp end={stat.value} duration={2} />}+
              </h3>
              <p className="text-lg mt-2 text-[#0B2E33] font-bold uppercase tracking-wide">{stat.label}</p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
