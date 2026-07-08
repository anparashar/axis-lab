import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

const papers = [
  {
    year: "2026",
    title:
      "A Framework of Hybrid Deep Learning and Nature-Inspired Algorithms for Accurate Multi-Class Fundus Disease Classification",
    journal: "Experimental Eye Research",
    doi: "https://doi.org/10.1016/j.exer.2026.110966",
    featured: true,
  },
  {
    year: "2025",
    title:
      "A Computationally Efficient and Lightweight Hybrid Deep Residual Network for Fundus Image Denoising",
    journal: "Optics & Laser Technology",
    doi: "https://doi.org/10.1016/j.optlastec.2025.113656",
  },
  {
    year: "2025",
    title:
      "Artificial Spots Detection in Fundus Images Using Wavelet-Based U-Net",
    journal:
      "Biomedical Engineering: Applications, Basis and Communications",
    doi: "https://doi.org/10.4015/S1016237225500619",
  },
  {
    year: "2025",
    title:
      "Noise Estimation and Removal in Fundus Images Using Pyramid Real Image Denoising Network",
    journal: "Lecture Notes in Electrical Engineering",
    doi: "https://doi.org/10.1007/978-981-97-4359-9_17",
  },
  {
    year: "2024",
    title:
      "Detection of Artificial Spots in Fundus Images Using Modified U-Net Based Semantic Segmentation",
    journal: "Computers & Electrical Engineering",
    doi: "https://doi.org/10.1016/j.compeleceng.2024.109719",
  },
  {
    year: "2023",
    title:
      "Denoising of Fundus Images Using Feed-Forward Convolutional Neural Networks",
    journal: "IEEE ELEXCOM",
    doi: "https://doi.org/10.1109/ELEXCOM58812.2023.10370735",
  },
];

function Publications() {
  return (
    <section id="publications" className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400">
            Research Publications
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Publications by
            <span className="text-cyan-400">
              {" "}Dr. Anuj Kumar Parashar
            </span>
          </h2>

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto">
            Research contributions in Artificial Intelligence,
            Deep Learning, Computer Vision, Medical Image Analysis,
            and Healthcare AI.
          </p>
        </motion.div>

        {/* Publication Cards */}
        <div className="mt-16 space-y-6">

          {papers.map((paper, index) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-700 bg-slate-950 p-8 hover:border-cyan-400 transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

                <div>

                  <div className="flex items-center gap-3">

                    <span className="text-cyan-400 font-semibold">
                      {paper.year}
                    </span>

                    {paper.featured && (
                      <span className="bg-cyan-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
                        Featured
                      </span>
                    )}

                  </div>

                  <h3 className="text-2xl font-semibold mt-4">
                    {paper.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {paper.journal}
                  </p>

                </div>

                <a
                  href={paper.doi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-cyan-500 text-black px-5 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
                >
                  View Paper
                  <FaExternalLinkAlt />
                </a>

              </div>
            </motion.div>
          ))}

        </div>

        {/* Scholar Button */}
        <div className="text-center mt-16">
          <a
            href="https://scholar.google.com/citations?user=zw-ZZfgAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-400 transition"
          >
            View Google Scholar Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default Publications;