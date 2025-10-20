"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { listingsData } from "../listings/listingsData";

const ServicesCarousel = () => {
  return (
    <div className="w-full flex flex-col items-center mt-10">
      {/* Header with title and buttons */}
      <div className="flex flex-col gap-8 w-full max-w-5xl  mb-6 pt-4">
        <div>
          <h2 className="text-sm text-gray-800 font-medium">
            Luxurious experience service
          </h2>

          <h3 className="text-xl sm:text-3xl font-bold text-gray-900">
            We Provide The Best Residences
          </h3>
        </div>

        {/* Buttons (must be inside Carousel context) */}
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-5xl relative"
        >
          {/* Absolutely position the nav buttons above carousel */}
          <div className="absolute md:-top-12 md:right-12 -top-6 right-10  flex gap-0 md:gap-2 ">
            <CarouselPrevious className="rounded-full bg-gray-600 hover:bg-gray-800 text-white hover:text-white cursor-pointer" />
            <CarouselNext className="rounded-full bg-gray-600 hover:bg-gray-800 text-white hover:text-white cursor-pointer" />
          </div>

          <CarouselContent>
            {listingsData.map((item) => (
              <CarouselItem
                key={item.id}
                className="basis-full sm:basis-1/2 lg:basis-1/4"
              >
                <Card className="overflow-hidden pt-0 hover:shadow-lg rounded-none transition-all duration-300">
                  <CardContent className="p-0">
                    <img
                      src={item.imageUrl}
                      alt={item.description}
                      className="w-full h-80 sm:h-56 object-cover"
                    />
                  </CardContent>
                  <CardHeader className="p-3">
                    <CardTitle className="text-sm sm:text-base font-semibold">
                      {item.description}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm flex items-center justify-between text-gray-500">
                      <p className="text-gray-900 font-bold mt-1">
                        Ksh {item.price.toLocaleString()}
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default ServicesCarousel;
