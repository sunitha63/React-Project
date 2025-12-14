import { useEffect, useState } from "react";
import { getUserData } from "../../services/userservice";
import type { UserData } from "../../data/user.type";

// sections
import HeroComponent from "../../component/sections/hero/hero.component";
import EducationComponent from "../../component/sections/education/education.component";
import SkillsComponent from "../../component/sections/skill/skill.component";
import ProjectsComponent from "../../component/sections/project/project.component";

const HomePage = () => {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    getUserData().then(setUser);
  }, []);

  if (!user) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <main>
      {/* HERO SECTION (FIRST LOAD) */}
      <section id="home">
        <HeroComponent profile={user.profile} />
      </section>

      {/* EDUCATION */}
      <section id="education">
        <EducationComponent education={user.education} />
      </section>

      {/* SKILLS */}
      <section id="skills">
        <SkillsComponent skills={user.skills} />
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <ProjectsComponent projects={user.projects} />
      </section>
    </main>
  );
};

export default HomePage;
