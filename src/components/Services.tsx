import { motion } from 'framer-motion';
import { SERVICES } from '../data/gallery';

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#191919] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>02</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Disciplines</span>
            </div>

            <h2
              id="services-heading"
              className="mt-4 font-display text-4xl font-light text-[#F4F0E8] sm:text-5xl lg:text-6xl"
            >
              Photography{' '}
              <span className="font-editorial italic text-[#B49A73]">Services</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed font-light text-[#A5A19A]">
              From intimate studio portraiture to commercial campaigns and celebrations,
              each assignment is approached with intentional lighting, clean composition,
              and thoughtful framing.
            </p>

            <p className="mt-8 border-l border-[#B49A73]/50 pl-4 font-editorial italic text-base text-[#F4F0E8]/75">
              &ldquo;Every frame is shaped around people, atmosphere, and honest detail.&rdquo;
            </p>
          </div>

          {/* Right Minimal Editorial Service List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F4F0E8]/10 border-t border-b border-[#F4F0E8]/10">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#B49A73]">
                      {service.number}
                    </span>
                    <h3 className="font-display text-2xl font-light text-[#F4F0E8] transition-colors duration-300 group-hover:text-[#B49A73] sm:text-[1.75rem]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed font-light text-[#A5A19A] sm:col-span-7 sm:text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
