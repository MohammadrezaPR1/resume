import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { RoadJourney, RoadMilestone, RoadBridge } from '../components/RoadJourney';
import { useResumeData } from '../hooks/useResumeData';

const HomeEn = () => {
  const { data } = useResumeData();

  useEffect(() => {
    document.title = `${data.profile.full_name_en} — ${data.profile.role_en}`;
  }, [data.profile.full_name_en, data.profile.role_en]);

  return (
    <>
      <Navbar />
      <main>
        <Hero profile={data.profile} />
        <RoadJourney>
          <RoadBridge startX={86} endX={72} />
          <RoadMilestone id="about">
            <About
              profile={data.profile}
              pillars={data.pillars}
              education={data.education}
            />
          </RoadMilestone>

          <RoadBridge startX={70} endX={56} />
          <RoadMilestone id="experience">
            <Experience experiences={data.experiences} />
          </RoadMilestone>

          <RoadBridge startX={54} endX={40} />
          <RoadMilestone id="projects">
            <Projects projects={data.projects} />
          </RoadMilestone>

          <RoadBridge startX={38} endX={24} />
          <RoadMilestone id="skills">
            <Skills skillGroups={data.skillGroups} />
          </RoadMilestone>

          <RoadBridge startX={22} endX={10} />
          <RoadMilestone id="contact">
            <Contact profile={data.profile} />
          </RoadMilestone>
        </RoadJourney>
      </main>
    </>
  );
};

export default HomeEn;
