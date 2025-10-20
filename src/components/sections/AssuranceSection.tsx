import { ArrowRight, Check } from "lucide-react";
import { Button } from "../ui/button";
import comfyRoom from "../../assets/images/assurance/comfy-room.jpg";

const AssuranceSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-20 px-[3rem] ">
      <div>
        <img src={comfyRoom} alt="" />
      </div>
      <div className=" flex flex-col items-start justify-center gap-10">
        <div className="">
          <h3 className="text-gray-800 capitalize font-semibold">
            Insurance features
          </h3>
          <p className="capitalize text-3xl md:text-5xl font-bold">
            We're quality service providers with love
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="flex gap-3">
              <Check className="bg-emerald-400 text-white rounded-full p-1" />
              <span className="font-bold">Certified Insurance</span>
            </h3>

            <p className="text-gray-800">
              Don't worry we have gone through the certification <br />
              process so our insurance is safe and secure
            </p>
          </div>
          <div>
            <div>
              <h3 className="flex gap-3">
                <Check className="bg-amber-400 text-white rounded-full p-1" />
                <span className="font-bold">20+ Years Experience</span>
              </h3>

              <p className="text-gray-800">
                Don't worry we have gone through the certification <br />
                process so our insurance is safe and secure
              </p>
            </div>
          </div>
        </div>
        <Button className="rounded-full bg-black text-white hover:bg-gray-800 hover:text-white cursor-pointer flex justify-center items-center gap-2">
          <span>Expore Buildings</span>
          <ArrowRight className="size-4" />
        </Button>{" "}
      </div>
    </div>
  );
};

export default AssuranceSection;
