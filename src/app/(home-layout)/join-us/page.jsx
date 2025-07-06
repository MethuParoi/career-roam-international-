import JoinUsSection from "@/components/home/join-us/JoinUs";
import JoinUsForm from "@/components/home/join-us/JoinUsForm";


const JoinUs = () => {
  return (
    <div className="py-4 md:py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 ">
      <JoinUsSection/>
      <JoinUsForm/>
    </div>
  );
};

export default JoinUs;