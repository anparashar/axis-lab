import { motion } from "framer-motion";
import {
  FaBrain,
  FaRobot,
  FaLaptopCode,
  FaLightbulb,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBrain className="text-4xl text-cyan-400" />,
    title: "Artificial Intelligence",
    description:
      "Research in AI, Deep Learning, and Intelligent Decision Systems.",
  },
  {
    icon: <FaRobot className="text-4xl text-cyan-400" />,
    title: "Innovation",
    description:
      "Developing innovative solutions through interdisciplinary research.",
  },
  {
    icon: <FaLaptopCode className="text-4xl text-cyan-400" />,
    title: "Technology",
    description:
      "Hands-on learning using modern tools, frameworks, and AI platforms.",
  },
  {
    icon: <FaLightbulb className="text-4xl text-cyan-400" />,
    title: "Entrepreneurship",
    description:
      "Supporting student startups, research commercialization, and innovation.",
  },
];

function About() {
  return (
    <section id="about" className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-cyan-400 uppercase tracking-[4px]">
            About AXIS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            AI eXperience &
            <span className="text-cyan-400"> Innovation Space</span>
          </h2>

          <p className="mt-8 text-gray-300 max-w-3xl mx-auto leading-8">
            AXIS Lab is a multidisciplinary research and innovation laboratory
            dedicated to advancing Artificial Intelligence, Machine Learning,
            Computer Vision, Robotics, Data Science, and Intelligent Systems
            through impactful research and collaborative innovation.
          </p>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid lg:grid-cols-2 gap-10 mt-20">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-cyan-400">
              Vision
            </h3>

            <p className="mt-5 text-gray-300 leading-8">
              To become a globally recognized center of excellence in
              Artificial Intelligence research, innovation, and technology
              transfer, empowering students and researchers to solve
              real-world challenges.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-slate-800 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-cyan-400">
              Mission
            </h3>

            <ul className="mt-5 space-y-4 text-gray-300 list-disc list-inside">
              <li>Promote cutting-edge AI research.</li>
              <li>Encourage interdisciplinary collaboration.</li>
              <li>Develop intelligent solutions for society.</li>
              <li>Support innovation and entrepreneurship.</li>
            </ul>
          </motion.div>

        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-slate-800 rounded-2xl p-8 text-center hover:bg-slate-700 transition"
            >
              <div className="flex justify-center">
                {feature.icon}
              </div>

              <h4 className="text-xl font-semibold mt-6">
                {feature.title}
              </h4>

              <p className="mt-4 text-gray-300 text-sm leading-7">
                {feature.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default About;