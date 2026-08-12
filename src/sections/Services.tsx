import { motion } from 'framer-motion';
import { FlaskConical, Handshake, ShieldCheck, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: FlaskConical,
    title: 'Discovery as a Service',
    summary: 'Bring us a target, walk away with validated candidates.',
    points: ['AI-driven hit identification', 'In-silico ADMET screening', 'Lead optimization reports'],
  },
  {
    icon: Handshake,
    title: 'Co-Development',
    summary: 'Embed our platform inside your existing pipeline.',
    points: ['Shared IP frameworks', 'Joint clinical translation', 'Dedicated research pod'],
  },
  {
    icon: ShieldCheck,
    title: 'Platform Licensing',
    summary: 'License the Nexus Interface for internal use.',
    points: ['API + on-prem deployment', 'Custom model fine-tuning', 'Compliance & audit support'],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-signal uppercase mb-3">Engagement Models</h2>
            <h3 className="font-display text-4xl md:text-5xl font-semibold text-ink max-w-xl">
              Three ways to <span className="italic font-light text-slate">work with us.</span>
            </h3>
          </div>
          <p className="text-slate max-w-sm">
            Whether you need a single validated candidate or a fully embedded research
            partnership, we scope engagements around your therapeutic priorities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col p-8 rounded-[32px] border border-ink/10 bg-mist hover:bg-ink transition-colors duration-500 cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-white group-hover:bg-signal/15 w-fit mb-8 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-ink group-hover:text-signal transition-colors duration-500" />
                </div>

                <h4 className="text-xl font-bold text-ink group-hover:text-white mb-2 transition-colors duration-500">
                  {service.title}
                </h4>
                <p className="text-sm text-slate group-hover:text-fog mb-6 transition-colors duration-500">
                  {service.summary}
                </p>

                <ul className="flex flex-col gap-2 mb-8">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-slate group-hover:text-fog flex items-center gap-2 transition-colors duration-500"
                    >
                      <span className="w-1 h-1 rounded-full bg-signal shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-signal transition-colors duration-500">
                  Request a proposal
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
