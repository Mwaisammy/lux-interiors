import { Button } from "@/components/ui/button";
import navLogo from "../assets/images/nav/image-removebg-preview.png";
import navBackground from "../assets/images/nav/warm-living-room.jpg";
import { ArrowRight, Menu, X } from "lucide-react";
import Carousel from "@/components/nav/carousel";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { to: "/", label: "Land" },
    { to: "/", label: "Buildings" },
    { to: "/", label: "Call" },
    { to: "/", label: "Agents" },
    { to: "/", label: "Properties" },
  ];

  return (
    <header
      style={{
        backgroundImage: `url(${navBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        height: "90vh",
      }}
      className="relative flex flex-col items-center"
    >
      <div className="absolute inset-0 bg-black/50 opacity-50"></div>
      <div className="absolute top-0 left-0 right-0 flex  justify-between  py-2 px-12 ">
        <div className="">
          <img src={navLogo} alt="" className="size-10 " />
        </div>
        <div className="hidden md:block">
          <ul>
            <li className="grid grid-cols-2 gap-x-[4rem] text-white ">
              {navLinks.map((link) => (
                <a
                  href={link.to}
                  className="hover:text-amber-600 transition-all .3s ease-in-out"
                >
                  {link.label}
                </a>
              ))}
            </li>
          </ul>
        </div>

        <Button
          className="flex md:hidden z-50 cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-4 w-4 text-white" />
          ) : (
            <Menu className="h-4 w-4 text-white" />
          )}
        </Button>

        {isMenuOpen && (
          <div className="absolute top-0 left-0 right-0 p-10 bg-black/45 backdrop-blur-sm z-40">
            <nav className="flex flex-col items-center top-10 gap-4">
              {navLinks.map((link) => (
                <a
                  href={link.to}
                  className="text-white hover:text-amber-600 transition-all .3s ease-in-out"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>

      <div className="absolute top-1/4 md:left-0 py-2 px-12  text-white flex flex-col items-center md:items-start gap-6">
        <h4 className="text-lg capitalize tracking-wide">
          Elevate your living space
        </h4>
        <p className="text-sm md:text-5xl font-semibold tracking-normal">
          We design the place where <br /> people love to be together.
        </p>

        <Button className="bg-white text-black rounded-full px-6 py-5">
          Explore buildings
          <ArrowRight />
        </Button>
      </div>
      <div className="absolute bottom-5 right-0 md:ml-auto">
        <Carousel />
      </div>
    </header>
  );
};

export default Header;
