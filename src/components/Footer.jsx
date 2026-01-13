import React from "react";

const Footer = () => {
  const footerLinks = [
    { label: "Privacy Policy", link: "#" },
    { label: "Terms of Use", link: "#" },
    { label: "Sales Policy", link: "#" },
    { label: "Legal", link: "#" },
    { label: "Site Map", link: "#" },
  ];

  return (
    <footer>
      <div className="py-6 px-20 flex flex-col items-center bg-[#0e0e0e] gap-4 text-white">
        <p>Copyright © 2025 Raama Inc. All rights reserved.</p>

        <ul className="flex gap-6">
          {footerLinks.map(({ label, link }) => (
            <li key={label}>
              <a href={link}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
