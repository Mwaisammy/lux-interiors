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
import { listingsData } from "./listingsData";

const ListingsCarousel = () => {
  return (
    <div className="w-full flex justify-center mt-10">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-5xl"
      >
        <CarouselContent>
          {listingsData.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-full sm:basis-1/2 md:basis-3/4"
            >
              <Card className="overflow-hidden  pt-0 hover:shadow-lg rounded-none transition-all duration-300">
                <CardContent className="p-0 ">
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
                    <div>
                      {item.amenities?.bedroom} Beds •{" "}
                      {item.amenities?.bathroom} Baths • {item.amenities?.size}{" "}
                      sqft
                    </div>
                    <p className="text-gray-900 font-bold mt-1 ml-auto">
                      Ksh {item.price.toLocaleString()}
                    </p>
                  </CardDescription>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default ListingsCarousel;
