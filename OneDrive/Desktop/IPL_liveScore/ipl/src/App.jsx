import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

export default function APP() {
  const [currentMatches, setCurrentMatches] = useState([]);
  async function getMatches() {
    try {
      const result = await axios.get(
        "https://api.cricapi.com/v1/currentMatches?apikey=7dbdcb80-f985-4b66-aa68-8520668cb75b&offset=0"
      );
      setCurrentMatches(result.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  useEffect(function () {
    getMatches();
    axios.get(
      "https://api.cricapi.com/v1/currentMatches?apikey=7dbdcb80-f985-4b66-aa68-8520668cb75b&offset=0"
    );
  }, []);

  return (
    <div>
      <h1>Welcome to IPL Score Board</h1>
      <div className="matches">
        {currentMatches.length > 0 ? (
          currentMatches.map((match, index) => (
            <div className="first" key={match.id || index}>
              <h2>{match.name}</h2>
              <p>Date: {match.date}</p>
              {match.score?.map((k, i) => (
                <div key={i}>
                  <p>Score: {k.innings}</p>
                  <p>
                    Over: {k.overs}, Runs: {k.runs}, Wickets: {k.wickets}
                  </p>
                </div>
              ))}
              <p>Final Verdict: {match.status}</p>
            </div>
          ))
        ) : (
          <p>Loading matches...</p>
        )}
      </div>
    </div>
  );
}
