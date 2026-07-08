import { motion } from "framer-motion";

function Stats() {
  const stats = [
    {
      number: "10+",
      title: "Research Papers",
    },
    {
      number: "6+",
      title: "Research Domains",
    },
    {
      number: "15+",
      title: "Citations",
    },
    {
      number: "100%",
      title: "Innovation",
    },
  ];

  return (
    <section className="bg-slate-900 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-slate-800 rounded-2xl p-8 text-center"
            >
              <h2 className="text-4xl font-bold text-cyan-400">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-300">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;