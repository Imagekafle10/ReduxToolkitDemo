import React from "react";
import { useDispatch } from "react-redux";
import { clearAll } from "../store/slices/UserSlice";
import { DeleteOutlined } from "@ant-design/icons";

export const DeleteAllUser = () => {
  const dispatch = useDispatch();

  const handleClearAll = () => {
    dispatch(clearAll());
  };

  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={handleClearAll}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg 
        text-black hover:bg-red-700 hover:text-white 
                   font-semibold shadow-md transition-transform 
                   hover:scale-105 active:scale-95"
      >
        <DeleteOutlined />
        Clear All Users
      </button>
    </div>
  );
};
