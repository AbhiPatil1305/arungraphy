import { motion } from 'framer-motion';
import { CREATIVE_PROCESS } from '../data/gallery';

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#191919] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F4F0E8]/10 pb-12 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>06</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Methodology</span>
            </div>

            <h2
              id="process-heading"
              className="mt-4 font-display text-4xl font-light text-[#F4F0E8] sm:text-5xl lg:text-6xl"
            >
              Creative{' '}
              <span className="font-editorial italic text-[#B49A73]">Process</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#A5A19A] sm:text-sm">
            Five deliberate stages guiding every photoshoot from initial concept to
            final tonal polish.
          </p>
        </div>

        {/* Five-Stage Editorial Sequence */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-[#F4F0E8]/10 bg-[#F4F0E8]/10 sm:grid-cols-2 lg:grid-cols-5">
          {CREATIVE_PROCESS.map((item, i) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between bg-[#191919] p-7 transition-colors duration-300 hover:bg-[#141414]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.24em] text-[#B49A73]">
                    {item.step}
                  </span>
                  <span className="h-[1px] w-6 bg-[#F4F0E8]/15 transition-all duration-300 group-hover:w-10 group-hover:bg-[#B49A73]" />
                </div>

                <h3 className="mt-9 font-display text-2xl tracking-[0.06em] font-light text-[#F4F0E8]">
                  {item.title}
                </h3>
              </div>

              <p className="mt-5 text-xs leading-relaxed font-light text-[#A5A19A] sm:text-sm">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
