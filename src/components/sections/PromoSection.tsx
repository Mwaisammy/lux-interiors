import { ArrowRight } from "lucide-react";
import promoBanner from "../../assets/images/nav/warm-fireplace.jpg";
import { Button } from "../ui/button";

const PromoSection = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${promoBanner})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        height: "90vh",
      }}
      className="flex flex-col items-center justify-center gap-4 relative bg-rose-400 mx-[20px]"
    >
      <div className="absolute inset-0 bg-black/50 opcacity-50" />
      <div className="flex flex-col items-center justify-center gap-6 z-40">
        <h1 className="text-white font-semibold">
          Elevate your living experience
        </h1>
        <p className="text-white text-2xl md:text-5xl font-semibold ">
          We design the places where <br /> people love to be together.
        </p>

        <Button className="rounded-full bg-white text-black hover:bg-gray-200 hover:text-black cursor-pointer flex justify-center items-center gap-2">
          <span>Expore Buildings</span>
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
};

export default PromoSection;
