import { ArrowRight } from "lucide-react";
import futuristicHouse from "../../assets/images/support/futuristic-house.jpg";
import { Button } from "../ui/button";

const SupportSection = () => {
  return (
    <div className="mt-20 flex flex-col items-center justify-center gap-10 ">
      <div className="grid grid-cols-1 md:grid-cols-2 p-[1rem] gap-[1.5rem] bg-gray-300 ">
        <div className=" flex flex-col items-center justify-center gap-4">
          <h4 className="font-semibold text-2xl">Financial Support</h4>
          <h2 className="text-4xl md:text-5xl font-bold text-center">
            More savings less investment
          </h2>
          <p className="text-gray-700">
            Solar energy is the radiant light and heat emitted from the sun,{" "}
            <br />
            harnest through various technoligies to generate electricity.
          </p>
          <Button className="rounded-full flex justify-center items-center gap-2">
            <span>Expore Buildings</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
        <div>
          <img
            src={futuristicHouse}
            className="w-full h-[50vh] lg:h-[90vh] object-cover"
            alt="work-of-art"
          />
        </div>
      </div>
    </div>
  );
};

export default SupportSection;
