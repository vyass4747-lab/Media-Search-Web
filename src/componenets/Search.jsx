import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchslice";

const Search = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const submithandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };

  return (
    <div className="w-full flex justify-center mt-10">
      <form
        onSubmit={submithandler}
        className="flex items-center gap-3 w-full max-w-3xl 
        bg-white/5 backdrop-blur-lg border border-white/10 
        p-2 rounded"
      >
        {/* Input */}
        <input
          onChange={(e) => setText(e.target.value)}
          value={text}
          type="text"
          placeholder="Search Anything..."
          className="flex-1 px-6 py-3 rounded
          bg-[#0f0c29]/60 text-white placeholder-white/50 
          focus:outline-none 
          focus:border-purple-400/60 
          focus:shadow-[0_0_15px_rgba(139,92,246,0.5)] 
          transition-all duration-300"
        />

        {/* Button */}
        <button
          className="px-6 py-3 rounded
          bg-gradient-to-r from-purple-500 to-indigo-500 
          text-white font-semibold 
          shadow-lg 
          hover:scale-105 
          hover:shadow-[0_0_20px_rgba(139,92,246,0.7)] 
          active:scale-95 
          transition-all duration-300"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default Search;
