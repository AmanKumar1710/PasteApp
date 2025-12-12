import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {useDispatch, useSelector} from "react-redux"
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {

  const {id} = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.filter((p) => p._id == id)[0];
  console.log("Final Paste: ", paste);


  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-2 mt-2 border-white-500 rounded-xl bg-zinc-500 pl-4"
          type="text"
          placeholder="Enter Title Here"
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* <button
          onClick={createPaste}
          className="p-2 mt-2 border-white-500 rounded-xl bg-zinc-500"
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button> */}
      </div>

      <div className="mt-8">
        <textarea
          className="rounded-xl border-white-500 bg-[#000000a2] mt-4 min-w-[500px] p-4"
          value={paste.content}
          placeholder="Enter Content Here"
          disabled
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  )
}

export default ViewPaste
