export const Banner = () => {
  return (
     <section className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
   
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl" />

      {/* Glossy Reflection */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />

      {/* Radial Light Behind Image */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 80% 60%, rgba(99,102,241,.5), transparent 35%)",
        }}
      />

   <div className="absolute left-1/4 top-1/2 -translate-y-1/2">
  <div className="flex gap-4">
    <button className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:scale-105 transition">
      View Projects
    </button>

    <button className="px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-slate-900 transition">
      Contact Me
    </button>
  </div>
</div>
      <div className="max-w-7xl mx-auto h-screen flex justify-end items-end px-8">

        <div className="flex flex-col items-center">

   {/* Image */}
          <img
            src="/images/daniela.png"
            alt="Daniela Villanueva"
            className="w-80 h-auto object-cover"
          />
          {/* Text */}
          <div className="flex flex-col gap-0 mb-2">
            <h5 className="m-0 text-lg font-medium text-gray-300 leading-none">
              Software Engineer
            </h5>

            <h1 className="m-0 text-5xl font-bold text-white leading-none">
              Daniela Villanueva
            </h1>
          </div>

       
        </div>

      </div>
    </section>
  );
};