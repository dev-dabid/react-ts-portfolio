import Yeonwoo from "../assets/yeonwoo.jfif";

const Hero = () => {
  return (
    <section className="h-screen bg-zinc-950 text-zinc-100 flex px-6 lg:px-0">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between gap-12 mt-20 lg:mt-40">
        <div className="flex flex-col flex-1 items-center lg:items-start">
          <div className="flex items-center gap-2 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <p className="text-emerald-500 font-mono text-sm tracking-widest uppercase">
              Available for new Projects
            </p>
          </div>

          <h1 className="text-[clamp(5rem,15vh,8rem)] font-black tracking-tighter mb-2 leading-none ">
            DAVID<span className="text-emerald-500">.</span>
          </h1>

          <h2 className="text-[clamp(1.1rem,4.2vh,2.25rem)] font-bold text-zinc-400 mb-6 tracking-tight">
            FRONTEND DEVELOPER
          </h2>

          <p className="text-zinc-400 text-[clamp(1.2rem,2vh,1.25rem)] max-w-[40ch] lg:max-w-[55ch] leading-relaxed mb-10 text-center lg:text-start">
            I enjoy creating websites and strive to improve both how they look
            and how they function. I’m{" "}
            <span className="text-zinc-100">actively developing</span> my skills
            in <span className="text-zinc-100">layout design</span> and the
            <span className="text-zinc-100"> logic</span> that connects
            everything seamlessly.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="text-xs py-4 px-[clamp(1rem,10vh,1.75rem)] bg-emerald-500 text-zinc-100 font-bold rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] hover:scale-105 transition-all duration-300">
              Download CV
            </button>

            <button className="py-4 px-[clamp(1rem,10vh,1.75rem)] border border-zinc-800 text-zinc-100 font-medium rounded-full hover:bg-zinc-900 transition-all duration-300">
              LinkedIn
            </button>
          </div>
        </div>

        <div className=" hidden lg:flex justify-center relative">
          <div className="w-[400px] h-[500px] bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-center relative overflow-hidden">
            <span className="text-zinc-800 text-8xl font-black">
              <img src={Yeonwoo} alt="" />
            </span>

            <div className="absolute bottom-10 -left-1 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-4 rounded-2xl shadow-2xl">
              <p className="text-sm font-medium">🐈 Cat & Dog Dad</p>
              <p className="text-xs text-zinc-500">
                5+ years of petting experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
