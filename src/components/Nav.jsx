const Nav = () => {
  const elements = [
    { label: "Accueil", link: "#" },
    { label: "Boutique", link: "#" },
    { label: "A propos", link: "#" },
    { label: "Contact", link: "#" },
  ];

  return (
    <nav className="sticky top-0 z-50 py-4 px-6 md:px-20 flex justify-between items-center bg-[#0e0e0e]">
      <a href="/" aria-label="Retour à l'accueil">
        <img src="/vite.svg" alt="Logo du site"></img>
      </a>

      <ul className="hidden md:flex justify-center items-center gap-14 text-sm font-semibold text-red-700">
        {elements.map(({ label, link }) => (
          <li key={label} className="hover:scale-105">
            <a href={link}>{label}</a>
          </li>
        ))}
      </ul>

      <button className="md:hidden">☰</button>

      <div className="flex gap-4">
        <button aria-label="Rechercher" className="hover:scale-110 transition">
          <img src="/search.svg" alt="Rechercher" className="w-6 h-6" />
        </button>
        <button aria-label="Panier" className="hover:scale-110 transition">
          <img src="/cart.svg" alt="Panier" className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};

export default Nav;
