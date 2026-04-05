import React from "react";
import { useSelector } from "react-redux";
import Collectioncard from "./Collectioncard";

const Collectionpage = () => {
  const collection = useSelector((state) => state.collection.items);

  return (
    <div className=" h-[80%] mx-auto flex gap-3 py-3 flex-wrap overflow-y-scroll">
      {collection.map((item, idx) => {
        return (
          <div key={idx}>
            <Collectioncard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default Collectionpage;
