import React from "react";

import project1 from "../assets/projects/project1.jpg";
import project2 from "../assets/projects/project2.jpg";
import project3 from "../assets/projects/project3.jpg";

const projects = [
  {
    title: "Analytics Dashboard",
    category: "Web Design",
    image: project1,
  },

  {
    title: "Finance Mobile App",
    category: "UI/UX Design",
    image: project2,
  },

  {
    title: "SaaS Landing Page",
    category: "Development",
    image: project3,
  },
];

const Projects = () => {
  return (
    <section className="py-32 relative overflow-hidden">

      {/* BG GLOW */}
      <div className="absolute right-0 top-40 w-[400px] h-[400px] bg-purple-600/20 blur-[140px] rounded-full"></div>

      <div className="container-custom relative z-10">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

          <div className="max-w-3xl">

            <p className="text-purple-400 uppercase tracking-[3px] text-sm mb-4">
              Portfolio
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight font-[Space_Grotesk]">
              Selected projects that showcase our expertise
            </h2>

          </div>

          {/* BUTTON */}
          <button className="border border-white/10 hover:border-purple-500 transition px-8 py-4 rounded-full font-medium w-fit">
            View All Projects
          </button>

        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 p-8">

                <p className="text-purple-400 text-sm mb-2">
                  {project.category}
                </p>

                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;