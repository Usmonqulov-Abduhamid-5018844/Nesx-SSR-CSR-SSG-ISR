    import { IProduct } from '@/types';
import { memo } from 'react';

    const Product = async () => {
        const respons = await fetch("https://dummyjson.com/products", {next:{revalidate: 60 * 5}})
        const data = await respons.json()
        
    return (
  <>
      <h1 className="mx-auto flex justify-center text-2xl font-bold mt-10">
        ISR
      </h1>
      <div className="container flex flex-wrap gap-5 mt-20">
        {data?.products?.map((item: IProduct) => (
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

    export default memo(Product);