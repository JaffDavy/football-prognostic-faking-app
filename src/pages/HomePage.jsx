import { useState } from "react";
import Header from "../Components/Header.jsx";
import Main from "../Components/Main.jsx";

const DEFAULT_TEAM = {
  name: "Select Home Team",
  url: "placeholder_logo.png",
};
const DEFAULT_AWAY_TEAM = {
  name: "Select Away Team",
  url: "placeholder_logo.png",
};

export default function HomePage() {
  const [homeTeam, setHomeTeam] = useState(DEFAULT_TEAM);
  const [awayTeam, setAwayTeam] = useState(DEFAULT_AWAY_TEAM);

  const handleTeamSelection = (club, slot) => {
    if (slot === "Home" && club.name === awayTeam.name) {
      alert("Please select a different team for the Home slot.");
      return;
    }
    if (slot === "Away" && club.name === homeTeam.name) {
      alert("Please select a different team for the Away slot.");
      return;
    }

    if (slot === "Home") {
      setHomeTeam(club);
    } else {
      setAwayTeam(club);
    }
  };

  return (
    <div className="flex flex-col items-center bg-[url('/championsleagubg.jpg')] bg-cover bg-center bg-no-repeat min-h-screen w-full">
      <div className="w-full max-w-6xl p-4 flex flex-col items-center">
        <Header homeTeam={homeTeam} awayTeam={awayTeam} />

        <Main onTeamSelect={handleTeamSelection} />
      </div>
    </div>
  );
}
