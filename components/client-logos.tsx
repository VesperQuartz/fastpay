"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const clients = [
  { name: "toss", color: "text-blue-600" },
  { name: "Google", color: "text-red-500" },
  { name: "FedEx", color: "text-purple-600" },
  { name: "NOKIA", color: "text-blue-800" },
  { name: "blende", color: "text-orange-500" },
  { name: "TNT", color: "text-yellow-500" },
  { name: "GitLab", color: "text-gray-800" },
  { name: "FERRARI", color: "text-red-600" },
]

const ClientLogos = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900">Our Clients</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 0.6, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              className="text-center transition-all duration-300"
            >
              <div className={`text-2xl font-bold ${client.color}`}>{client.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClientLogos
