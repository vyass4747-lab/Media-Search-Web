import React from "react";
import { useDispatch } from "react-redux";
import { addcollection, addedToast } from "../Redux/features/collectionslice";

const Resutlpage = ({ item }) => {
  const dispatch = useDispatch();
  const addtocollection = (item) => {
    dispatch(addcollection(item));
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
              addtocollection(item);
              dispatch(addedToast());
            }}
            className="bg-blue-900 font-semibold px-2 h-7"
          >
            save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resutlpage;
