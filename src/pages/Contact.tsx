import { motion } from "framer-motion";
import NightSceneBacklit from "@/components/NightSceneBacklit";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const Contact = () => {
  return (
    <section className="h-screen w-full bg-white text-black font-sans overflow-hidden flex items-center justify-center relative max-lg:h-auto max-lg:min-h-0 max-lg:items-start max-lg:overflow-visible max-lg:py-16">
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 w-full h-full max-lg:max-w-2xl max-lg:mx-auto max-lg:px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Left Column — heading + social links */}
        <div className="flex flex-col justify-center px-8 md:px-12 lg:px-14 py-8 lg:py-12">
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.9] tracking-tight text-left">
              Let's <br />
              Connect
            </h2>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col gap-5">
            <p className="text-sm md:text-base font-normal leading-relaxed text-black/70 max-w-sm">
              I'm open to internships, collaborations and interesting projects. Reach out through any of these.
            </p>

            <div className="flex flex-col gap-3 mt-1">
              <a
                href="mailto:sahilpoply28@gmail.com"
                className="group flex items-center gap-3 text-black/60 hover:text-black transition-colors duration-300"
              >
                <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-black/30 w-20 flex-shrink-0">
                  Email
                </span>
                <span className="font-sans text-sm font-medium tracking-wide group-hover:underline underline-offset-4">
                  sahilpoply28@gmail.com
                </span>
              </a>

              <a
                href="https://github.com/Sahil689172"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-black/60 hover:text-black transition-colors duration-300"
              >
                <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-black/30 w-20 flex-shrink-0">
                  GitHub
                </span>
                <span className="font-sans text-sm font-medium tracking-wide group-hover:underline underline-offset-4">
                  github.com/Sahil689172
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/sahil-poply/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-black/60 hover:text-black transition-colors duration-300"
              >
                <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-black/30 w-20 flex-shrink-0">
                  LinkedIn
                </span>
                <span className="font-sans text-sm font-medium tracking-wide group-hover:underline underline-offset-4">
                  linkedin.com/in/sahil-poply
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Moonlit Petals animation */}
        <motion.div
          variants={itemVariants}
          className="relative hidden lg:block h-full"
          style={{ background: "#000000" }}
        >
          <NightSceneBacklit
            background="#000000"
            blossomColor="#A0CDFF"
            speed={100}
            petals={140}
            wind={30}
            scale={100}
            glow={50}
            direction="left"
            style={{ width: "100%", height: "100%" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
