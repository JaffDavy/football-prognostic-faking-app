const TeamLogo = ({ teamName, logoUrl, isHome }) => (
  <div className="flex flex-col items-center p-4">
    <div
      className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200 flex items-center justify-center"
      style={{
        backgroundImage: `url(${logoUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span className="text-xl font-extrabold text-gray-700 opacity-50">
        LOGO
      </span>
    </div>

    <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-white text-center drop-shadow-md">
      {teamName}
    </h2>
    <p className="text-sm font-light text-gray-300">
      {isHome ? "HOME" : "AWAY"}
    </p>
  </div>
);

const ScoreInput = ({ score, setScore }) => (
  <div className="flex flex-col items-center justify-center">
    <div className="text-6xl sm:text-8xl font-extrabold text-white bg-black bg-opacity-70 rounded-lg py-2 px-6 shadow-2xl min-w-[100px] text-center mb-4 border-2 border-yellow-400">
      {score}
    </div>

    <div className="flex space-x-2">
      <button
        onClick={() => setScore((prev) => (prev < 99 ? prev + 1 : prev))}
        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
        aria-label="Increase score"
      >
        +
      </button>
      <button
        onClick={() => setScore((prev) => (prev > 0 ? prev - 1 : 0))}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
        aria-label="Decrease score"
      >
        -
      </button>
    </div>
  </div>
);

export default function Header({ homeTeam, awayTeam }) {
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);

  return (
    <div className="min-h-screen p-4 flex flex-col items-center w-full">
      <div className="absolute bg-cover bg-center bg-no-repeat opacity-40"></div>

      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-center my-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-wider">
          Football Prognostic Faking App
        </h1>

        <div className="rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform hover:scale-[1.01] transition duration-300 ease-in-out">
          <div className="flex justify-around items-center space-x-4">
            <TeamLogo
              teamName={homeTeam.name}
              logoUrl={homeTeam.url}
              isHome={true}
            />
            <div className="flex justify-center items-center space-x-6">
              <ScoreInput score={homeScore} setScore={setHomeScore} />

              <div className="text-7xl sm:text-8xl font-extrabold text-yellow-400 drop-shadow-[0_0_8px_rgba(255,255,0,0.8)] mx-6 mb-22">
                :
              </div>

              <ScoreInput score={awayScore} setScore={setAwayScore} />
            </div>

            <TeamLogo
              teamName={awayTeam.name}
              logoUrl={awayTeam.url}
              isHome={false}
            />
          </div>

          <div className="mt-6 text-center text-sm font-medium text-gray-300 border-t border-gray-600 pt-4">
            UEFA Champions League Final
          </div>
        </div>
      </div>

      <button className="bg-yellow-500 hover:bg-yellow-600 text-black transform hover:scale-[1.05] transition duration-300 ease-in-out cursor-pointer mt-8 px-8 py-3 rounded-full font-extrabold text-xl shadow-[0_10px_20px_rgba(255,255,0,0.4)]">
        Print Predictions
      </button>
    </div>
  );
}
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
        Select Teams (Next: **{currentSelectionSlot}**)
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
