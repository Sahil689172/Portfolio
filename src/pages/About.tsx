import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const STATS = [
  { value: "50+",  label: "Projects Built"             },
  { value: "3+",   label: "Leadership Roles"           },
  { value: "5+",   label: "Hackathon Achievements"     },
  { value: "100+", label: "DSA Problems Solved"        },
];

const SOCIALS = [
  { label: "GitHub",   href: "https://github.com/Sahil689172"                  },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sahil-poply/"        },
];

const About = ({ id }: { id?: string }) => {
  const [vh, setVh] = useState(
    typeof window !== "undefined" ? window.innerHeight : 800
  );

  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollY } = useScroll();

  const y1       = useTransform(scrollY, [0,          vh * 0.45], [60, 0]);
  const opacity1 = useTransform(scrollY, [0,          vh * 0.40], [0, 1]);

  const y2       = useTransform(scrollY, [vh * 0.05,  vh * 0.50], [60, 0]);
  const opacity2 = useTransform(scrollY, [vh * 0.05,  vh * 0.45], [0, 1]);

  const y3       = useTransform(scrollY, [vh * 0.05,  vh * 0.45], [60, 0]);
  const opacity3 = useTransform(scrollY, [vh * 0.05,  vh * 0.40], [0, 1]);

  const y4       = useTransform(scrollY, [vh * 0.15,  vh * 0.55], [60, 0]);
  const opacity4 = useTransform(scrollY, [vh * 0.15,  vh * 0.50], [0, 1]);

  const y5       = useTransform(scrollY, [vh * 0.25,  vh * 0.65], [60, 0]);
  const opacity5 = useTransform(scrollY, [vh * 0.25,  vh * 0.60], [0, 1]);

  return (
    <section
      id={id}
      className="relative z-10 w-full bg-white text-black font-sans px-6 md:px-12 lg:px-20 flex items-center max-lg:items-start py-16 lg:min-h-screen lg:py-20"
    >
      <h2 className="sr-only">About</h2>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-5 lg:gap-x-5 gap-y-16 w-full max-w-[1600px] mx-auto min-w-0">

        {/* LEFT COLUMN (50%)  */}
        <div className="md:col-span-6 lg:col-span-6 flex flex-col gap-8 pr-0 lg:pr-8">

          {/* Stats Grid (2x2) */}
          <motion.div style={{ y: y1, opacity: opacity1 }}>
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-10 md:gap-y-12 w-full min-w-0">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-2 pb-5 border-b border-black/20 min-w-0"
                >
                  <span className="font-sans font-black text-[clamp(2.25rem,13vw,3.75rem)] md:text-5xl lg:text-[5.5rem] tracking-tighter leading-none text-black drop-shadow-sm">
                    {stat.value}
                  </span>
                  <span className="font-sans text-[11px] lg:text-[10px] font-bold tracking-[0.2em] uppercase text-black/50 leading-snug lg:whitespace-nowrap mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Inline tech stack summary */}
          <motion.p
            style={{ y: y5, opacity: opacity5 }}
            className="font-sans text-sm lg:text-base tracking-[0.1em] text-black/40 leading-[1.8] mt-6"
          >
            <span className="font-semibold text-black/60 tracking-[0.15em]">Core:&nbsp;</span>
            Python, TypeScript, Node.js, FastAPI, PostgreSQL, REST APIs, Docker, Git. Comfortable across the full stack — React &amp; Next.js on the frontend, LangChain &amp; RAG pipelines on the AI layer. I care about the whole system, not just the feature.
          </motion.p>

        </div>

        {/* RIGHT COLUMN (50%) */}
        <div className="md:col-span-6 lg:col-span-6 flex flex-col gap-10 justify-center">

          {/* Quote */}
          <motion.blockquote
            style={{ y: y3, opacity: opacity3 }}
            className="font-serif italic text-3xl md:text-4xl lg:text-5xl leading-[1.6] tracking-tight text-black/90 m-0 p-0"
          >
            &ldquo;I build systems that connect intelligent models to real
            people&nbsp;&mdash; scalable, purposeful, and built to last.&rdquo;
          </motion.blockquote>

          {/* Bio paragraph */}
          <motion.div
            style={{ y: y4, opacity: opacity4 }}
            className="flex flex-col gap-4 lg:pr-12"
          >
            <p className="font-sans text-base md:text-lg lg:text-xl leading-[2] text-black/60 font-light">
              Computer Science and Engineering student specialising in Data Science at
              Vellore Institute of Technology, Chennai. I build practical software that
              combines backend engineering, artificial intelligence and full-stack
              development — from scalable APIs and RAG pipelines to agentic AI workflows
              and real-world business applications.
            </p>
          </motion.div>


        </div>


      </div>
    </section>
  );
};

export default About;