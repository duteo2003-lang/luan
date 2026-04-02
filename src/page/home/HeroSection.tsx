import { ImageContainer } from "@/components/common/ImageContainer";
import { FlyingFlowers } from "@/components/ui/FlyingFlowers";
import { motion } from "motion/react";
import Typewriter from "typewriter-effect";

export const HeroSection = () => {
  const item = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      id="hero"
      className="flex flex-col space-y-2 items-center mt-4  "
    >
      <FlyingFlowers />
      <div className="flex flex-col space-y-2 items-center mt-4  ">
        <ImageContainer
          src="/luan.jpg"
          className="w-1/2 h-1/2 object-cover rounded-3xl"
        />
      </div>

      <motion.h1
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-5xl text-center"
      >
        Leader Software Engineer
      </motion.h1>
      <h1 className="text-3xl md:text-5xl text-primary text-center  text-stroke-black text-stroke-2">
        Nguyễn Thiện Luân
      </h1>
      <h4>
        グエン・ティエン・ルアン
      </h4>
      <motion.div
        variants={item}
        className="h-6 text-center text-2xl md:text-4xl font-bold text-primary "
      >
        <Typewriter
          options={{
            strings: [
              "Junior Software Engineer",
              "Love coding and developing applications",
              "Gym and Reading books",
              "Playing games and watching movies",
            ],
            autoStart: true,
            loop: true,
            deleteSpeed: 30,
            delay: 45,
          }}
        />
      </motion.div>
      <motion.div
        className=" rounded-3xl  p-4 mt-3  md:mt-2
          transition-all duration-300 flex justify-center max-w-[600px] "
      >
        <p className="text-gray-700 text-[15px] leading-relaxed  text-center text-2xl font-semibold ">

          Xin chào, tôi là Nguyễn Thiện Luân, một Junior Software Engineer tại Công Ty ISV-Viet Nam.
          Tui thích code và phát triển ứng dụng. Tui thích gym và đọc sách. Tui thích chơi game và xem phim. 
        </p>
      </motion.div>


    </motion.div>
  );
};
