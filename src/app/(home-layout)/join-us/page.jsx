import JoinUsSection from "@/components/home/join-us/JoinUs";
import JoinUsForm from "@/components/home/join-us/JoinUsForm";

const JoinUs = () => {
  return (
    <div className="relative overflow-hidden py-4 md:py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50">
      {/* Background image (absolute inside relative parent) */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: "url('/hero/hero.avif')",
        }}
      />

      {/* Dual cinematic gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />

      {/* Decorative blobs (all pointer-events-none so they don’t block scroll/interactions) */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary-400/15 rounded-full blur-2xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-accent-400/15 rounded-full blur-xl animate-bounce pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-secondary-400/15 rounded-full blur-lg animate-float pointer-events-none" />
      <div className="absolute top-2/3 right-1/3 w-20 h-20 bg-primary-300/10 rounded-full blur-xl animate-pulse pointer-events-none" />

      {/* Content wrapper at a higher z-index so it sits above all backgrounds */}
      <div className="relative z-10">
        <JoinUsSection />
        <JoinUsForm />
      </div>
    </div>
  );
};

export default JoinUs;
