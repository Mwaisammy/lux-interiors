import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <div className="bg-gray-700 h-[60vh] mt-20 flex flex-col  justify-between py-5 px-10">
      <div className="flex items-center justify-between">
        <h3 className="text-4xl text-white font-semibold">
          Make your dreams come true <br /> with us
        </h3>
        <Button className="rounded-full bg-white text-black hover:bg-gray-200 hover:text-black cursor-pointer flex justify-center items-center gap-2">
          <span>Contact with us</span>
          <ArrowRight className="size-4" />
        </Button>{" "}
      </div>
      <div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Explore */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Showcase
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Culture
                </a>
              </li>
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigate</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400  transition"
                >
                  Land
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Buildings
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Call
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Social</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white text-gray-400 transition"
                >
                  Behance
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacts</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-white " />
                <span className="text-gray-400 hover:text-white cursor-pointer">
                  250 Hawtown Road, New York
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-white" />
                <span className="text-gray-400 hover:text-white cursor-pointer">
                  +9158 8584 9857
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-white" />
                <span className="text-gray-400 hover:text-white cursor-pointer">
                  hello@seative.digital
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="text-white text-center">Copyright @ 2023</div>
    </div>
  );
};

export default Footer;
