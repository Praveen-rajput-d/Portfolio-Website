import React from "react";
import Tilt from "react-parallax-tilt";
import { skillInfomation } from "../../constant";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-[7vw] lg:px-[12vw] font-sans bg-skills-gradient"
    >
      {/* Section Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          SKILLS
        </h2>

        <div className="w-14 h-1 bg-[#8245ec] mx-auto mt-2 rounded-full"></div>

        <p className="text-gray-400 mt-4 text-base sm:text-lg">
          My technical expertise and skills in modern development technologies.
        </p>
      </div>

      {/* Skills Cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-x-10 gap-y-10">
        {skillInfomation.map((category) => (
          <Tilt
            key={category.title}
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            perspective={1200}
            scale={1.02}
            transitionSpeed={800}
            gyroscope={false}
            className="w-full h-full"
          >
            <div
              className="w-full h-full min-h-[220px] flex flex-col justify-center
              bg-[#111827] rounded-2xl
              border border-purple-500/30
              px-7 py-8
              shadow-[0_0_20px_rgba(130,69,236,0.15)]
              hover:border-purple-500/70
              hover:shadow-[0_0_35px_rgba(130,69,236,0.3)]
              transition-all duration-300"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-200 mb-8 text-center">
                {category.title}
              </h3>

              <div className="flex flex-wrap justify-center items-center gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-center gap-2
                    bg-[#1b2333] border border-gray-700
                    rounded-full px-4 py-2.5
                    hover:border-purple-500
                    hover:bg-purple-500/10
                    hover:-translate-y-1
                    transition-all duration-300"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 object-contain"
                    />

                    <span className="text-gray-300 text-sm font-medium whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Skills;