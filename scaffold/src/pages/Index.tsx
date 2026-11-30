// Starter page. Replace it with the real website the user asks for.
import { SplitText, Reveal, Magnetic } from "@/components/motion";
import { MadeWithBrightbuild } from "@/components/made-with-brightbuild";

const Index = () => {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-blue-100 px-6">
      <div className="max-w-3xl text-center">
        <SplitText
          text="Your website starts here"
          className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900"
        />
        <Reveal delay={0.5}>
          <p className="mt-6 text-lg md:text-xl text-slate-600">
            Describe your business and Brightbuild will design a beautiful,
            animated website for it.
          </p>
        </Reveal>
        <Reveal delay={0.7} className="mt-10">
          <Magnetic>
            <span className="inline-block rounded-full bg-blue-600 px-8 py-4 text-white font-medium shadow-lg shadow-blue-600/30">
              Let's build
            </span>
          </Magnetic>
        </Reveal>
      </div>
      <div className="absolute bottom-0 inset-x-0">
        <MadeWithBrightbuild />
      </div>
    </main>
  );
};

export default Index;
