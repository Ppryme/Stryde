import Image from "next/image";
import { motion } from "framer-motion";

const floatAnimation = { y: [0, -8, 0] };
const floatTransition = { repeat: Infinity, duration: 4.5, ease: "easeInOut" };

export default function OnboardingIntroSlides({ slide }) {
  return (
    <>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-bento-text tracking-tight mb-2">
        {slide.title}
      </h2>
      <p className="text-sm sm:text-base text-bento-muted max-w-md mb-6 leading-relaxed">
        {slide.description}
      </p>

      {/* Mockup frame (phone on mobile/tablet, desktop on laptop) */}
      <div className="relative w-full flex items-center justify-center py-4 my-2">
        {/* Purple radial glow */}
        <div className="absolute w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] lg:w-[520px] lg:h-[320px] rounded-full bg-gradient-to-tr from-stryde-primary/30 to-transparent blur-3xl opacity-70 pointer-events-none" />

        {/* Phone mockup (< lg) */}
        <motion.div
          animate={floatAnimation}
          transition={floatTransition}
          className="flex lg:hidden relative z-10 w-[210px] sm:w-[245px] aspect-[9/18.5] rounded-[36px] border-[6px] border-bento-border bg-bento-card shadow-[0_20px_50px_rgba(83,74,183,0.25),_0_15px_30px_rgba(0,0,0,0.8)] overflow-hidden items-center justify-center"
        >
          <Image
            src={slide.phoneImage}
            alt={slide.title}
            priority
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Desktop mockup (lg+) */}
        <motion.div
          animate={floatAnimation}
          transition={floatTransition}
          className="hidden lg:flex relative z-10 w-full max-w-[700px] xl:max-w-[780px] rounded-[24px] border-[6px] border-bento-border bg-bento-card shadow-[0_20px_50px_rgba(83,74,183,0.25),_0_15px_30px_rgba(0,0,0,0.8)] overflow-hidden items-center justify-center p-2"
        >
          <div className="w-full h-full rounded-[16px] overflow-hidden bg-bento-bg flex items-center justify-center">
            <Image
              src={slide.desktopImage}
              alt={`${slide.title} desktop preview`}
              priority
              className="w-full h-auto max-h-[380px] xl:max-h-[420px] object-contain rounded-[14px]"
            />
          </div>
        </motion.div>
      </div>
    </>
  );
}