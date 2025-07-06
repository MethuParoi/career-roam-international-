import TeamSection from "@/components/home/about-us/MeetOurTeam";
import MissionSection from "@/components/home/about-us/MissionSection";


const AboutUs = () => {
  return (
    <div className="py-4 md:py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 ">
      <MissionSection/>
      <TeamSection/>
    </div>
  );
};

export default AboutUs;