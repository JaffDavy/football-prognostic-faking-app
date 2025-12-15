import { useState } from "react";
import data from "../data.json";

function Main({ onTeamSelect }) {
  const [currentSelectionSlot, setCurrentSelectionSlot] = useState("Home");

  const handleClubClick = (club) => {
    onTeamSelect(club, currentSelectionSlot);

    setCurrentSelectionSlot((prevSlot) =>
      prevSlot === "Home" ? "Away" : "Home"
    );
  };

  return (
    <>
      <h3 className="text-xl font-bold text-center mt-8 text-white drop-shadow-md">
        Select Teams Your {currentSelectionSlot} Team
      </h3>
      <div className="club-container flex flex-wrap justify-center overflow-y-auto max-h-[70vh] gap-6 p-4 text-white text-center border-t border-gray-600 mt-4 pt-4">
        {data.clubs.map((club, index) => (
          <div
            key={index}
            className="cursor-pointer p-2 rounded-lg hover:bg-white/20 transition duration-200 club-item w-32"
            onClick={() => handleClubClick(club)}
          >
            <img
              src={club.url}
              alt={club.name}
              className="w-full h-auto object-contain mb-2 rounded-lg border border-gray-700 shadow-md"
            />
            <h2 className="font-semibold text-sm">{club.name}</h2>
          </div>
        ))}
      </div>
    </>
  );
}

export default Main;
