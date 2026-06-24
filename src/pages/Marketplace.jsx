import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllLaptops } from "../JS/Actions/laptopActions";
import LaptopCard from "../components/UI/LaptopCard";
import AddLaptop from "../components/UI/AddLaptop";
import Loading from "../components/UI/Loading";

const Marketplace = () => {
  const dispatch = useDispatch();
  const laptops = useSelector((state) => state.laptopReducer?.laptops || []);
  const load = useSelector((state) => state.laptopReducer?.load || false);

  useEffect(() => {
    dispatch(getAllLaptops());
  }, [dispatch]);

  if (load) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800">
      <h1 className="text-center text-3xl md:text-3xl font-bold text-white pt-16 pb-4 mt-8 mb-0">
        Our Gaming Laptops Collection
      </h1>

      <AddLaptop />

      <div className="flex justify-center px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl w-full">
          {laptops?.map((laptop) => (
            <LaptopCard key={laptop._id || laptop.id} laptop={laptop} />
          ))}
        </div>
      </div>
      <div className="h-5"></div>
    </div>
  );
};

export default Marketplace;
