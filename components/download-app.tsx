"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const DownloadApp = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16 text-gray-900"
        >
          Download Our App
        </motion.h2>

        <div className="flex justify-center gap-8 mb-12 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -10 }}
            className="transform transition-all duration-300"
          >
            <Image
              src={"/mobile3.png"}
              alt={"download our app"}
              width={600}
              height={500}
              className="mx-auto"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Image
              src="/placeholder.svg?height=60&width=180"
              alt="Download on Google Play"
              width={180}
              height={60}
              className="cursor-pointer"
            />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Image
              src="/placeholder.svg?height=60&width=180"
              alt="Download on App Store"
              width={180}
              height={60}
              className="cursor-pointer"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadApp;
