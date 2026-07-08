import { motion } from "framer-motion";
import heroImage from "../assets/images/hero-ai.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-cyan-400 uppercase tracking-[4px] font-semibold">
            AI eXperience & Innovation Space
          </span>

          <h1 className="mt-5 text-5xl lg:text-7xl font-extrabold leading-tight">
            Advancing
            <span className="text-cyan-400"> Intelligence</span>,
            <br />
            Shaping the Future
          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-8 max-w-xl">
            AXIS Lab is dedicated to pioneering research in Artificial
            Intelligence, Machine Learning, Deep Learning, Computer Vision,
            Data Science, Robotics, and Intelligent Healthcare Systems.
          </p>

          <div className="flex gap-5 mt-10">
            <a
              href="#research"
              className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Research
            </a>

            <a
              href="#publications"
              className="border border-cyan-500 hover:bg-cyan-500 hover:text-black px-8 py-4 rounded-xl transition"
            >
              Publications
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src={heroImage}
            alt="AXIS Lab AI"
            className="
              w-full
              max-w-3xl
              rounded-3xl
              shadow-2xl
              border
              border-cyan-500/20
            "
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;