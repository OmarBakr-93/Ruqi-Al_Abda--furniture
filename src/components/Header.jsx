import { useState } from "react";
import Logo from "../assets/roqi-logo.jpg";
import { FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="text-sm text-white w-full max-w-312.5 m-auto">
      <nav className="relative h-17.5 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-white text-gray-900 transition-all shadow">
        <img className="w-18 h-18" src={Logo} />
        <ul className="hidden md:flex items-center gap-3 space-x-8 md:pl-28">
          <li>
            <a href="#home">الرئيسية</a>
          </li>
          <li>
            <a href="#about">عنا</a>
          </li>
          <li>
            <a href="#menu">المنتجات</a>
          </li>
          <li>
            <a href="#testimonial">اراء العملاء</a>
          </li>
          <li>
            <a href="#contact">تواصل معنا</a>
          </li>
        </ul>
        <button className="hidden md:block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition">
          <h2 className="inline-block">3121 380 58 996+</h2>
          <FaWhatsapp className="inline-block ml-2 w-10 h-10" />
        </button>


        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="menu-btn"
          type="button"
          className="menu-btn inline-block md:hidden active:scale-90 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
          >
            <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
          </svg>
        </button>

        {isOpen && (
          <div className="mobile-menu absolute top-20 left-0 w-full bg-white shadow-sm p-6  md:hidden z-50">
            <ul className="flex flex-col space-y-4 text-lg items-center">
              <li>
                <a href="#home">الرئيسية</a>
              </li>
              <li>
                <a href="#about">عنا</a>
              </li>
              <li>
                <a href="#menu">المنتجات</a>
              </li>
              <li>
                <a href="#testimonial">اراء العملاء</a>
              </li>
              <li>
                <a href="#contact">تواصل معنا</a>
              </li>
              <li>
                <button className="md:block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition">
                  <h2 className="inline-block">3121 380 58 996+</h2>
                  <FaWhatsapp className="inline-block ml-2 w-10 h-10" />
                </button>
              </li>
            </ul>
            
          </div>
        )}
      </nav>
    </div>
  );
}
