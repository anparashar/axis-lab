import { motion } from "framer-motion";
import events from "../data/events";

function Events() {
  return (
    <section id="events" className="bg-slate-950 py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[5px] text-cyan-400">
            News & Events
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Latest Activities
          </h2>

          <p className="mt-6 text-gray-300">
            Workshops, conferences, competitions and achievements.
          </p>
        </motion.div>

        <div className="relative mt-20">

          <div className="absolute left-5 top-0 bottom-0 w-1 bg-cyan-500"></div>

          {events.map((event, index) => (

            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative pl-16 pb-16"
            >

              <div className="absolute left-0 top-2 w-10 h-10 rounded-full bg-cyan-500 border-4 border-slate-950"></div>

              <div className="bg-slate-900 rounded-2xl p-8 border border-slate-700">

                <span className="text-cyan-400 text-sm">
                  {event.date}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {event.title}
                </h3>

                <p className="mt-4 text-gray-300">
                  {event.description}
                </p>

                <span className="inline-block mt-6 bg-slate-800 px-4 py-2 rounded-full">
                  {event.category}
                </span>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Events;