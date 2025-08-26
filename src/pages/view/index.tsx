import React, { memo, useState } from "react";
import { useStudent } from "../../api/hooks/useStudent";
import { useSearchParams } from "react-router-dom";

const ViewStudent = () => {
  const { data } = useStudent();
  const [seachParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(seachParams.get("q") || "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);

    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const filter = data?.filter((item: any) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Search student..."
          className="w-full sm:w-1/2 px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 outline-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {filter?.map((item: any) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 flex items-center gap-4"
          >
            <div className="flex-shrink-0">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-16 h-16 rounded-full object-cover border"
              />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">
                {item.name}
              </h1>
              <p className="text-sm text-gray-500">
                Age: <strong>{item.age}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ViewStudent);
