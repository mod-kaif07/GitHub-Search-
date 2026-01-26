import React, { useState, useEffect, use } from "react";
import { data } from "react-router-dom";
import { useParams } from "react-router-dom";

const Githubpage = () => {
  const { username } = useParams();
  const [data, setdData] = useState("");

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`).then((res) =>
      res.json().then((data) => {
        // console.log(data);
        setdData(data);
      }),
    );
  });
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6 text-center">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Welcome <span className="text-blue-600">{data.name}</span>
        </h1>

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={data.avatar_url}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md mb-4"
          />
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-700">Bio:</span>{" "}
            {data.bio}
          </p>
        </div>

        {/* Stats */}
        <div className="flex justify-between bg-slate-100 rounded-xl p-4">
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{data.followers}</p>
            <p className="text-xs text-slate-500">Followers</p>
          </div>

          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">
              {data.public_repos}
            </p>
            <p className="text-xs text-slate-500">Public Repos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Githubpage;
