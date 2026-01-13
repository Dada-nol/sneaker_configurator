const Hero = () => {
  return (
    <section className="relative w-full h-[90vh]">
      <div className="absolute inset-0 bg-black/30 z-0"></div>

      <div className="absolute top-1/4 right-1/2 translate-x-1/2 md:right-1/8 md:translate-x-0 flex flex-col justify-center items-center gap-10">
        <h1 className="font-black text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-[#942036] to-gray-400 drop-shadow-2xl tracking-tight">
          Créer <br></br> votre paire <br></br>de sneakers
          <br></br>
          unique
        </h1>
        <div className="flex flex-col md:flex-row gap-5">
          <button className="border-2 border-gray-400 px-4 py-2 bg-[#942036] rounded-xl text-white hover:bg-white hover:text-[#942036] transition-all duration-500 ease-in">
            Voir les produits
          </button>
          <button className="border-2 border-gray-400 px-4 py-2 bg-[#942036] rounded-xl text-white hover:bg-white hover:text-[#942036] transition-all duration-500 ease-in">
            Nous contacter
          </button>
        </div>
      </div>
      <img
        src="/sneaker.jpg"
        alt="Chaussures rouges"
        className="h-full w-full"
      />
    </section>
  );
};

export default Hero;
