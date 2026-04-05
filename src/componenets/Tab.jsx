import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTabs } from "../Redux/features/searchslice";

const Tab = () => {
  const tabs = ["photos", "videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activetabs);
  return (
    <div className="flex justify-center mt-8">
      <div className="flex gap-3 p-2 rounded-full bg-white/5 backdrop-blur-lg border border-white/10">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => dispatch(setActiveTabs(tab))}
            className={`px-5 py-2 rounded-full capitalize transition-all duration-300
              ${
                activeTab === tab
                  ? "bg-[#302b63]/70 text-white shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tab;
