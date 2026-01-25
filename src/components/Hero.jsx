import Sneaker from "./three/Sneaker";

const Hero = () => {
  return (
    <section
      className="
        relative w-full h-[100vh]
        flex flex-col md:flex-row items-center justify-between
        px-8 md:px-20
        bg-[radial-gradient(circle_at_30%_30%,#2a2a2a,#0f0f0f)]
        text-white
        overflow-hidden
      "
    >
      {/* GRAIN / NOISE (optionnel mais très pro) */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[url('/noise.png')]" />

      {/* TEXTE */}
      <div className="relative z-10 max-w-xl space-y-6">
        <h1 className="font-black leading-tight tracking-tight text-5xl md:text-7xl">
          Crée ta sneaker.
          <br />
          <span className="text-[#942036]">En 3D.</span>
          <br />
          En temps réel.
        </h1>

        <p className="text-gray-400 text-lg max-w-md">
          Une expérience immersive de personnalisation produit, directement dans
          le navigateur.
        </p>

        <div className="w-full flex justify-center items-center gap-4 pt-4">
          <button
            className="
              px-6 py-3 rounded-full
              bg-gradient-to-r from-[#942036] to-[#b02a44]
              text-white font-medium
              hover:scale-105 transition-transform
            "
          >
            Découvrir
          </button>

          <button
            className="
              px-6 py-3 rounded-full
              border border-white/20
              text-white/80
              hover:bg-white hover:text-black
              transition-all
            "
          >
            Contact
          </button>
        </div>
      </div>

      {/* 3D */}
      <div className="relative z-10 w-full md:w-1/2 h-[400px] md:h-[600px]">
        <Sneaker />
      </div>
    </section>
  );
};

export default Hero;
