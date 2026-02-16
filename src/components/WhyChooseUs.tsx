"use client";

import { easeOut, motion } from "framer-motion";

export default function ProtectionAdvocacy() {
  // Animation pour la liste
  const listItem = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5, ease: easeOut },
    }),
  };

  return (
    <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
      {/* Animation image */}
      <motion.img
        className="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex"
        src="/more.png"
        alt="Advocacy for People with Disabilities"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* Animation texte */}
      <motion.div
        className="text-gray-500 sm:text-lg dark:text-gray-400"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        <motion.h2
          className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-black"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          Protection and Advocacy for People with Disabilities in Tunisia
        </motion.h2>

        <motion.p
          className="mb-8 font-light lg:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          The National Disability Rights Network (NDRN) works in Washington, DC,
          on behalf of the Protection and Advocacy Systems (P&amp;As) and Client
          Assistance Programs (CAPs), the nation’s largest providers of legal
          advocacy services for people with disabilities.
        </motion.p>

        {/* Liste animée en cascade */}
        <ul
          role="list"
          className="pt-8 space-y-5 border-t border-gray-200 my-7 dark:border-gray-700"
        >
          {[
            "Promoting disability rights and inclusion",
            "Providing legal advocacy and support",
            "Training and technical assistance for P&As/CAPs",
            "Advocating for civil and human rights laws",
            "Strengthening organizations across Tunisia",
          ].map((item, index) => (
            <motion.li
              key={index}
              custom={index}
              className="flex space-x-3"
              variants={listItem}
              initial="hidden"
              animate="visible"
            >
              <svg
                className="flex-shrink-0 w-5 h-5 text-purple-500 dark:text-purple-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 
                  00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 
                  00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <span className="text-base font-medium leading-tight text-gray-900 dark:text-black">
                {item}
              </span>
            </motion.li>
          ))}
        </ul>

        <motion.p
          className="font-light lg:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          NDRN promotes the network’s capacity and ensures that Tunisia’s
          protection and advocacy systems remain strong, effective, and
          inclusive.
        </motion.p>
      </motion.div>
    </div>
  );
}
