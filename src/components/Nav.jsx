const Nav = () => {
  const elements = [
    { label: "Accueil", link: "#" },
    { label: "Boutique", link: "#" },
    { label: "À propos", link: "#" },
    { label: "Contact", link: "#" },
  ];

  return (
    <nav
      className="
        sticky top-0 z-50
        px-6 md:px-20 py-4
        flex items-center justify-between
        bg-black/30 backdrop-blur-md
        border-b border-white/10
        text-white
      "
    >
      {/* LOGO */}
      <a href="/" aria-label="Retour à l'accueil">
        <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#942036] via-red-300 to-white font-black text-2xl">
          Sneaker3D
        </p>
      </a>

      {/* LINKS */}
      <ul className="hidden md:flex gap-12 text-sm font-medium">
        {elements.map(({ label, link }) => (
          <li key={label} className="relative group">
            <a
              href={link}
              className="text-white/80 hover:text-white transition"
            >
              {label}
            </a>

            {/* underline */}
            <span
              className="
                absolute left-0 -bottom-1
                h-[2px] w-0 bg-[#942036]
                transition-all duration-300
                group-hover:w-full
              "
            />
          </li>
        ))}
      </ul>

      {/* ACTIONS */}
      <div className="flex items-center gap-5">
        <button
          aria-label="Rechercher"
          className="opacity-80 hover:opacity-100 transition"
        >
          <img src="/search.svg" alt="" className="w-5 h-5 " />
        </button>

        <button
          aria-label="Panier"
          className="opacity-80 hover:opacity-100 transition"
        >
          <img src="/cart.svg" alt="" className="w-5 h-5" />
        </button>

        {/* Burger */}
        <button className="md:hidden text-xl">☰</button>
      </div>
    </nav>
  );
};

export default Nav;
