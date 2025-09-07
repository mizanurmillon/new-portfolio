import React from "react";
import { motion } from "framer-motion";

const Portfolio = () => {
  return (
    <div className="font-sans bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md fixed w-full z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-600">
            Md Mizanur Rahman
          </h1>
          <nav className="space-x-6">
            <a href="#about" className="hover:text-indigo-600 transition">
              About
            </a>
            <a href="#skills" className="hover:text-indigo-600 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-indigo-600 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-indigo-600 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative bg-gradient-to-r from-indigo-50 to-purple-50 overflow-hidden">
        {/* Animated floating circles */}
        <div className="absolute top-0 left-0 w-full h-full">
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute w-40 h-40 bg-indigo-200 rounded-full top-20 left-10 opacity-50"
          />
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute w-24 h-24 bg-purple-200 rounded-full top-1/3 right-20 opacity-40"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center z-10 p-8"
        >
          <img
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt="Md Mizanur Rahman"
            className="w-36 h-36 mx-auto rounded-full shadow-lg mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I'm Md Mizanur Rahman
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-6">
            Laravel Backend Developer | React.js & Tailwind CSS Frontend
          </p>
          <a
            href="https://drive.google.com/file/d/1st4kqM2dEP7ICY8gwXkP6cKCKrZ6bSYN/view"
            className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition" target="_blank"
          >
            Download Resume
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section
        id="about"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 bg-white"
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
          <img
            src="https://lh3.googleusercontent.com/a/ACg8ocLmW3tIobbsPFtjvJazogZU2e-4bCpJ7xl-a2ImmvRctZ7v4DtW=s288-c-no"
            alt="About Me"
            className="w-64 h-64 rounded-lg shadow-lg mx-auto"
          />
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold mb-6">About Me</h3>
            <p className="max-w-xl mx-auto md:mx-0 text-gray-700">
              I am a passionate Laravel backend developer with 1+ year of
              experience building robust web applications. I also create
              beautiful, responsive frontends using React.js, Tailwind CSS,
              HTML, and CSS. I love turning ideas into real products.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 bg-indigo-50"
      >
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Skills</h3>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            {[
              "Laravel",
              "React.js",
              "Tailwind CSS",
              "HTML",
              "CSS",
              "JavaScript",
              "MySQL",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1 }}
                className="bg-white shadow-md px-6 py-3 rounded-lg font-semibold cursor-pointer transition"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 bg-white"
      >
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Projects</h3>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {[
              {
                title: "E-commerce App",
                description:
                  "Fullstack Laravel & React.js application with user authentication and payment gateway.",
                image:
                  "https://mdmizanur-rahman.netlify.app/assets/Screenshot_4-Cr8QcOqV.png",
                url: "https://melissabooth123.softvencefsd.xyz",
              },
              {
                title: "Custom Product Packaging Web Site",
                description:
                  "A responsive website for a packaging company using React.js and Tailwind CSS.",
                image:
                  "https://mdmizanur-rahman.netlify.app/assets/Screenshot%202025-05-01%20213111-r1vwyd74.png",
                url: "https://777bags.com",
              },
              {
                title: "Food Blog CMS",
                description: "CMS using Laravel backend and Tailwind frontend.",
                image:
                  "https://mdmizanur-rahman.netlify.app/assets/recipe-23ju9vDl.png",
                url: "https://health-recipes-frontend.netlify.app",
              },
            ].map((project) => (
              <motion.div
                key={project.title}
                whileHover={{ scale: 1.05 }}
                className="bg-indigo-50 rounded-lg shadow overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                  <p className="text-gray-700 mb-4">{project.description}</p>
                  <a
                    href={project.url}
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    View Project
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="py-20 bg-indigo-100"
      >
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Contact Me</h3>
          <p className="text-gray-700 mb-6">
            Email: mr7517218@gmail.com | Phone: +880 1705802099
          </p>
          <a
            href="mailto:mr7517218@gmail.com"
            className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition"
          >
            Send Email
          </a>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center text-gray-500">
        © 2025 Md Mizanur Rahman. All rights reserved.
      </footer>

      {/* Floating Social Icons */}
      <div className="fixed left-4 bottom-20 flex flex-col gap-4">
        {[
          {
            href: "https://github.com/mizanurmillon",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
              </svg>
            ),
          },
          {
            href: "https://www.linkedin.com/in/md-mizanur-rahman-5a1200280/",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                <path d="M8 11l0 5" />
                <path d="M8 8l0 .01" />
                <path d="M12 16l0 -5" />
                <path d="M16 16v-3a2 2 0 0 0 -4 0" />
              </svg>
            ),
          },
          {
            href: "https://www.facebook.com/mdmijanur.rahaman.54966834/",
            icon: (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
              </svg>
            ),
          },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="bg-indigo-600 text-white w-12 h-12 flex items-center justify-center rounded-full shadow-lg hover:bg-indigo-700 transition"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
