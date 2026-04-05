import React from "react";
import { useDispatch } from "react-redux";
import {
  removecollection,
  removeToast,
} from "../Redux/features/collectionslice";

const Collectioncard = ({ item }) => {
  const dispatch = useDispatch();
  const removefromcollection = (item) => {
    dispatch(removecollection(item));
  };

  return (
    <div id="card">
      <div className=" relative h-62 w-62 border-2 border-black ">
        <div className="h-full">
          <a href={item.url}>
            {item.type == "photo" ? (
              <img
                className="h-full w-full object-cover object-center "
                src={item.src}
              />
            ) : (
              ""
            )}
            {item.type == "video" ? (
              <video
                className="h-full w-full object-cover object-center "
                autoPlay
                loop
                muted
                src={item.src}
              ></video>
            ) : (
              ""
            )}
          </a>
        </div>
        <div className="flex justify-between items-center gap-3   absolute bottom-0">
          <h2 id="#bottom" className=" capitalize font-semibold text-white">
            {item.title}
          </h2>
          <button
            onClick={() => {
              removefromcollection(item);
              dispatch(removeToast());
            }}
            className="bg-blue-900 font-semibold px-2 h-7"
          >
            remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default Collectioncard;
