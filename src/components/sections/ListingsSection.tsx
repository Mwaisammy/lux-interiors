import ListingsCarousel from "../listings/listingsCarousel";

const ListingsSection = () => {
  return (
    <div className="mt-20">
      <div className="flex flex-col items-center justify-center gap-4">
        <h2 className="fonst-semibold text-sm">Listing Properties</h2>

        <p className="font-bold text-3xl text-center capitalize text-gray-800 ">
          Elevate your living <br /> experience
        </p>
      </div>

      <div>
        <ListingsCarousel />
      </div>
    </div>
  );
};

export default ListingsSection;
