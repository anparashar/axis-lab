import { motion } from "framer-motion";
import {
  FaBrain,
  FaRobot,
  FaEye,
  FaHeartbeat,
  FaChartLine,
  FaMicrochip,
} from "react-icons/fa";

const researchAreas = [
  {
    title: "Artificial Intelligence",
    icon: <FaBrain />,
    description:
      "Developing intelligent systems capable of learning, reasoning, and decision-making.",
  },
  {
    title: "Machine Learning",
    icon: <FaChartLine />,
    description:
      "Building predictive models and data-driven algorithms for real-world applications.",
  },
  {
    title: "Computer Vision",
    icon: <FaEye />,
    description:
      "Image processing, object detection, segmentation, and intelligent visual understanding.",
  },
  {
    title: "Healthcare AI",
    icon: <FaHeartbeat />,
    description:
      "AI solutions for disease diagnosis, medical imaging, and healthcare analytics.",
  },
  {
    title: "Robotics",
    icon: <FaRobot />,
    description:
      "Designing intelligent autonomous systems and human-robot collaboration.",
  },
  {
    title: "IoT & Smart Systems",
    icon: <FaMicrochip />,
    description:
      "Smart sensors, connected devices, and AI-powered intelligent environments.",
  },
];

function Research() {
  return (
    <section id="research" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400">
            Research Domains
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Research at
            <span className="text-cyan-400"> AXIS Lab</span>
          </h2>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-8">
            AXIS Lab conducts interdisciplinary research in Artificial
            Intelligence and emerging technologies, solving real-world
            challenges through innovation and collaboration.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {researchAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="rounded-2xl bg-slate-900 border border-slate-700 p-8 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-5xl text-cyan-400 mb-6">
                {area.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {area.title}
              </h3>

              <p className="mt-4 text-gray-300 leading-7">
                {area.description}
              </p>

              <button className="mt-8 text-cyan-400 hover:text-white transition">
                Learn More →
              </button>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Research;