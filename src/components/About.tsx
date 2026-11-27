import { motion } from "framer-motion";
import { styles } from "@/styles";
import { fadeIn, slideIn, textVariant } from "@/utils/motion";
import Avatar from "./three-js/Avatar";
import SectionWrapper from "@/hoc/SectionWrapper";

const About = () => {
  return (
    <div className="flex flex-col justify-between sm:my-10 sm:h-full sm:flex-row ">
      <div className="flex flex-col justify-center pb-8 sm:w-[60%] sm:pb-20">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubheader}>Introduction</p>
          <h2 className={styles.sectionHeader}>About Me</h2>
        </motion.div>
        <motion.p
          variants={fadeIn("left", 0.1, 1)}
          className="text-md mt-4 max-w-3xl leading-6 text-secondary sm:text-xl sm:leading-8"
        >
          I'm a full-stack engineer in London who loves building applications
          and fun visual experiences. I have just finished cycling 18,000km
          around the world, and now I'm back and looking for my next role!{" "}
        </motion.p>
      </div>
      <div className="static flex w-full items-center sm:w-[40%]">
        <motion.div
          className="aspect-square w-full"
          variants={slideIn("right", "spring", "easeIn", 0.5, 1)}
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");
