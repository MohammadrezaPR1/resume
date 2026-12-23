import { useEffect } from 'react';
import NavbarFa from '../components/fa/NavbarFa';
import HeroFa from '../components/fa/HeroFa';
import AboutFa from '../components/fa/AboutFa';
import ExperienceFa from '../components/fa/ExperienceFa';
import ProjectsFa from '../components/fa/ProjectsFa';
import SkillsFa from '../components/fa/SkillsFa';
import ContactFa from '../components/fa/ContactFa';
import { RoadJourney, RoadMilestone, RoadBridge } from '../components/RoadJourney';
import { useResumeData } from '../hooks/useResumeData';

const HomeFa = () => {
  const { data } = useResumeData();

  useEffect(() => {
    document.title = `${data.profile.full_name_fa} — ${data.profile.role_fa}`;
  }, [data.profile.full_name_fa, data.profile.role_fa]);

  return (
    <div dir="rtl" className="font-vazir text-right overflow-x-hidden">
      <NavbarFa />
      <main>
        <HeroFa profile={data.profile} />
        <RoadJourney>
          <RoadBridge startX={86} endX={72} />
          <RoadMilestone id="about">
            <AboutFa
              profile={data.profile}
              pillars={data.pillars}
              education={data.education}
            />
          </RoadMilestone>

          <RoadBridge startX={70} endX={56} />
          <RoadMilestone id="experience">
            <ExperienceFa experiences={data.experiences} />
          </RoadMilestone>

          <RoadBridge startX={54} endX={40} />
          <RoadMilestone id="projects">
            <ProjectsFa projects={data.projects} />
          </RoadMilestone>

          <RoadBridge startX={38} endX={24} />
          <RoadMilestone id="skills">
            <SkillsFa skillGroups={data.skillGroups} />
          </RoadMilestone>

          <RoadBridge startX={22} endX={10} />
          <RoadMilestone id="contact">
            <ContactFa profile={data.profile} />
          </RoadMilestone>
        </RoadJourney>
      </main>
    </div>
  );
};

export default HomeFa;
