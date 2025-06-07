"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const Newsletter = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-green-500 text-white p-12 rounded-3xl overflow-hidden relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-white opacity-10 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-24 h-24 bg-white opacity-10 rounded-full"
            />

            <CardContent className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold mb-2">Want to stay updated</h2>
                <p className="text-green-100">Get the latest news and updates from FastPay</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4 w-full md:w-auto"
              >
                <Input
                  placeholder="Enter your email"
                  className="bg-white text-gray-900 border-0 px-6 py-3 rounded-full min-w-[300px] focus:ring-2 focus:ring-yellow-400"
                />
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3 rounded-full transform hover:scale-105 transition-all duration-300">
                  Subscribe
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
