"use client";
import { IProduct } from "@/types";
import { memo, useEffect, useState } from "react";

const Home = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const json = await res.json();
        setData(json.products);
      } catch (err: any) {
        setError(err.message);
      }
    };
    getProducts();
  }, []);

  if (error) {
    return (
      <div className="container fixed top-1/2 left-1/2 transition-1/2 text-2xl text-red-500 font-bold ">
        Error: {error}
      </div>
    );
  }

  return (
    <>
      <h1 className="mx-auto flex justify-center text-2xl font-bold mt-10">
        CSR
      </h1>
      <div className="container flex flex-wrap gap-5 mt-20">
        {data?.map((item: IProduct) => (
          <div
            key={item.id}
            className="w-[400px] border-2 p-3 rounded-2xl border-gray-200 hover:shadow-2xl hover:translate-x-1 hover:translate-y-1"
          >
            <div className="w-[300px] h-[400px]  mx-auto">
              <img
                className="w-full h-full object-fill"
                src={item.thumbnail}
                alt=""
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-2xl">{item.title}</span>
              <strong className="text-[20px] text-red-500">
                {item.price} $
              </strong>
              <span
                title={item.description}
                className="line-clamp-3 text-gray-500"
              >
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default memo(Home);
