import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1c1d1f] text-gray-400 text-center py-6 border-t border-gray-700">
      <p className="text-gray-400 mb-3">
        © {new Date().getFullYear()} Coding Ninjas Clone. All Rights Reserved.
      </p>
      <div className="flex justify-center gap-6 text-orange-400">
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
        <a href="#">YouTube</a>
      </div>
    </footer>
  );
};

export default Footer;