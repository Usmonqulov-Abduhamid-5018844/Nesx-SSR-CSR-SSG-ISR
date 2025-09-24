import { memo } from "react";

const Louding = () => {
  return (
    <div className="continer">
      <div className="flex justify-center  mt-[100px]">
       <h1 className="text-4xl font-bold text-gray-600">Loading...</h1>
      </div>
    </div>
  );
};

export default memo(Louding);