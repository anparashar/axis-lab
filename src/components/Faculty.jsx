import { motion } from "framer-motion";
import {
  FaGoogle,
  FaLinkedin,
  FaGithub,
  FaOrcid,
} from "react-icons/fa";

import anuj from "../assets/images/anuj.png";

const faculty = [
  {
    name: "Dr. Anuj Kumar Parashar",
    designation: "Founder & Director",
    image: anuj,

    description:
      "Researcher in Artificial Intelligence, Deep Learning, Computer Vision, Medical Image Analysis, and Intelligent Healthcare Systems.",

    interests: [
      "Artificial Intelligence",
      "Deep Learning",
      "Computer Vision",
      "Medical Imaging",
      "Healthcare AI",
    ],

    scholar:
      "https://scholar.google.com/citations?user=zw-ZZfgAAAAJ&hl=en",

    linkedin: "#",

    github: "#",

    orcid:
      "https://orcid.org/0000-0003-4303-8052",
  },
];

function Faculty() {
  return (
    <section id="faculty" className="bg-slate-900 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="uppercase tracking-[5px] text-cyan-400">
            Our Team
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Faculty &
            <span className="text-cyan-400"> Leadership</span>
          </h2>

        </div>

        <div className="mt-16">

          {faculty.map((member, index) => (

            <motion.div

              key={index}

              initial={{opacity:0,y:40}}

              whileInView={{opacity:1,y:0}}

              transition={{duration:0.8}}

              viewport={{once:true}}

              className="grid lg:grid-cols-2 gap-10 items-center bg-slate-950 rounded-3xl p-10"

            >

              <div className="flex justify-center">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-80 h-80 rounded-full object-cover border-4 border-cyan-500"
                />

              </div>

              <div>

                <h3 className="text-4xl font-bold">
                  {member.name}
                </h3>

                <p className="text-cyan-400 text-xl mt-2">
                  {member.designation}
                </p>

                <p className="mt-6 text-gray-300 leading-8">
                  {member.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {member.interests.map((item)=>(
                    <span
                      key={item}
                      className="bg-slate-800 px-4 py-2 rounded-full"
                    >
                      {item}
                    </span>
                  ))}

                </div>

                <div className="flex gap-6 mt-10 text-2xl">

                  <a href={member.scholar} target="_blank">
                    <FaGoogle />
                  </a>

                  <a href={member.orcid} target="_blank">
                    <FaOrcid />
                  </a>

                  <a href={member.linkedin} target="_blank">
                    <FaLinkedin />
                  </a>

                  <a href={member.github} target="_blank">
                    <FaGithub />
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Faculty;