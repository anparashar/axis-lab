import { motion } from "framer-motion";

import {
  FaBrain,
  FaEye,
  FaHeartbeat,
  FaRobot,
} from "react-icons/fa";

const projects = [
  {
    title: "AI-Based Fundus Disease Detection",
    status: "Ongoing",
    icon: <FaEye />,
    technologies: [
      "Deep Learning",
      "CNN",
      "Medical Imaging",
    ],
    description:
      "Developing an intelligent system for automated retinal disease detection using deep learning and computer vision.",
  },
  {
    title: "Medical Image Denoising",
    status: "Completed",
    icon: <FaHeartbeat />,
    technologies: [
      "AI",
      "Image Processing",
      "Healthcare",
    ],
    description:
      "Research on lightweight deep neural networks for enhancing retinal images and improving diagnosis.",
  },
  {
    title: "Smart AI Assistant",
    status: "Planned",
    icon: <FaBrain />,
    technologies: [
      "Generative AI",
      "LLMs",
      "NLP",
    ],
    description:
      "An intelligent assistant designed to support students and researchers with academic and research tasks.",
  },
  {
    title: "Autonomous Robotics",
    status: "Ongoing",
    icon: <FaRobot />,
    technologies: [
      "Robotics",
      "IoT",
      "Computer Vision",
    ],
    description:
      "Building autonomous robotic systems for smart laboratories and industrial automation.",
  },
];

const statusColors = {
  Ongoing: "bg-green-500",
  Completed: "bg-blue-500",
  Planned: "bg-yellow-500 text-black",
};

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400">
            Innovation
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Research
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto">
            AXIS Lab focuses on solving real-world challenges through
            interdisciplinary research, innovation, and AI-powered technologies.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 transition-all"
            >
              <div className="flex items-center justify-between">

                <div className="text-5xl text-cyan-400">
                  {project.icon}
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {project.title}
              </h3>

              <p className="text-gray-300 mt-4 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-800 border border-slate-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button className="mt-8 bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-3 rounded-lg font-semibold transition">
                Learn More
              </button>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;