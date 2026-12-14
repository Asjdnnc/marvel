import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import localMovieCatalog from "../data/movieCatalog";
import "./TimelineComp.css";
import mcuShows from "../data/mcuShows";

const normalizeDate = (d) =>
  d.split("-").map((p, i) => (i > 0 ? p.padStart(2, "0") : p)).join("-");

// Phases start at the first release on/after these dates.
const PHASES = [
  ["2008-01-01", "The Infinity Saga: Phase One (2008-2012)"],
  ["2013-01-01", "Phase Two (2013-2015)"],
  ["2016-01-01", "Phase Three (2016-2019)"],
  ["2021-01-01", "The Multiverse Saga: Phase Four (2021-2022)"],
  ["2023-01-01", "Phase Five (2023-2025)"],
  ["2025-07-01", "Phase Six (2025-2027)"],
];

const phaseOf = (movie) =>
  PHASES.reduce((acc, [start, label]) => (movie.release_date >= start ? label : acc), PHASES[0][1]);

export default function Timeline() {
  const [movies, setMovies] = useState([]);
  const [loading, setloading] = useState(true);
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    const merged = [
      ...localMovieCatalog.map((m) => ({ ...m, type: "movie" })),
      ...mcuShows,
    ].map((item) => ({ ...item, release_date: normalizeDate(item.release_date) }));
    merged.sort((a, b) => a.release_date.localeCompare(b.release_date));
    setMovies(merged);
    setloading(false);
  }, []);

  const visible = movies.filter((m) => filter === "all" || m.type === filter.slice(0, -1));
  const shownPhases = new Set();
  const phaseHeading = (item) => {
    const label = phaseOf(item);
    if (shownPhases.has(label)) return null;
    shownPhases.add(label);
    return label;
  };

  const getVoteLabel = (movie) =>
    typeof movie.vote_average === "number" && movie.vote_average > 0 ? (
      <>
        {movie.vote_average} <i className="fa-solid fa-star" style={{ color: "#e8b10c" }}></i>
      </>
    ) : (
      movie.vote_average || "TBA"
    );
  const isShow = (m) => m.type === "show";
  const detailsList = (m) =>
    isShow(m)
      ? [getVoteLabel(m), m.creator || "Creator TBA", m.seasons || "Series", m.platform || "Disney+"]
      : [
          getVoteLabel(m),
          m.director || "Director TBA",
          m.runtime ? `${m.runtime} mins` : "Runtime TBA",
          m.budget ? `$${m.budget.toLocaleString()}` : "Budget TBA",
        ];
  const dateLabel = (m) => {
    const d = new Date(`${m.release_date}T00:00:00`);
    return `${d.toLocaleString("default", { month: "long" })} ${d.getFullYear()}`;
  };

  const renderCard = (m, style) => {
    const inner = (
      <>
        {m.poster_path ? (
          <img src={m.poster_path} style={{ width: "100%", height: "180px", borderRadius: "5px" }} alt={`${m.title} poster`} />
        ) : (
          <div
            style={{
              width: "100%", height: "180px", borderRadius: "5px", display: "flex",
              alignItems: "center", justifyContent: "center", textAlign: "center", padding: "10px",
              boxSizing: "border-box", fontSize: "20px", fontWeight: 700,
              background: "linear-gradient(135deg, #7a0c0c, #1b1b1b)",
            }}
          >
            {m.title}
          </div>
        )}
        <p className="text" style={{ fontSize: "21px", marginTop: "10px" }}>
          {m.title}
          {isShow(m) && (
            <span style={{ marginLeft: "8px", fontSize: "12px", background: "#e62429", borderRadius: "4px", padding: "2px 6px", verticalAlign: "middle" }}>
              SERIES
            </span>
          )}
        </p>
        <p className="text" style={{ color: "lightgrey" }}>{dateLabel(m)}</p>
      </>
    );
    return (
      <div className="timeline-content" style={style}>
        {isShow(m) ? (
          <div style={{ color: "white" }}>{inner}</div>
        ) : (
          <Link to={`/movies/${m._id}`} style={{ textDecoration: "none", color: "white" }}>{inner}</Link>
        )}
      </div>
    );
  };

  const renderList = (m, cls) => (
    <ul className={cls}>
      {detailsList(m).map((x, i) => <li key={i}>{x}</li>)}
    </ul>
  );

  const filters = [["all", "All"], ["movies", "Movies"], ["shows", "Shows"]];

  return (
    <div style={{ backgroundColor: "black", color: "white" }}>
      <header style={{ textAlign: "center", padding: "20px" }}>
        <h1 style={{ fontSize: "55px" }}>Timeline for MCU</h1>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "15px" }}>
          {filters.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              style={{
                padding: "8px 20px", borderRadius: "20px", border: "1px solid #e62429", cursor: "pointer",
                background: filter === key ? "#e62429" : "transparent", color: "white", fontSize: "16px",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <p style={{ fontSize: "20px", color: "#666666", paddingLeft: "100px", paddingRight: "100px" }}>
        Watching the Marvel Cinematic Universe (MCU) movies and Disney+ shows in chronological
        timeline order allows you to experience the story as it unfolds in the
        Marvel Universe itself, making the journey more immersive and emotionally
        impactful. The timeline connects the intricate arcs of iconic characters
        like Iron Man, Captain America, and Thor while weaving a cohesive
        narrative across multiple franchises. Following the timeline helps
        you understand crucial events and relationships, such as the formation
        of the Avengers, the rise of Thanos, and the implications of the Infinity
        Stones, in the sequence they were meant to be experienced. This order
        provides deeper insights into character motivations and ensures
        that key plot twists and post-credit scenes align seamlessly,
        enhancing your appreciation of the interconnected storytelling that defines the MCU.
      </p>
      <section className="design-section">
        <div className="timeline">
          {loading ? (
            <img src="https://cdn.dribbble.com/users/29051/screenshots/1671982/loading-anim-dribbble.gif" style={{ paddingLeft: "140px", height: "500px", width: "800px" }} />
          ) : visible.length > 0 ? (
            visible.map((m, index) => {
              const heading = phaseHeading(m);
              return (
                <div key={m._id}>
                  <div className="title">{heading ? <p>{heading}</p> : null}</div>
                  <div className={`timeline-row ${index % 2 === 0 ? "left" : "right"}`}>
                    <div className="timeline-middle">
                      <div className="timeline-circle"></div>
                    </div>
                    {index % 2 === 0 ? (
                      <>
                        <div className="timeline-details" style={{ width: "35%", marginRight: "10px" }}>
                          <p>{m.overview}</p>
                        </div>
                        {renderCard(m, { width: "21%", marginLeft: "18%" })}
                        <div className="details-right">{renderList(m, "list-right")}</div>
                      </>
                    ) : (
                      <>
                        <div className="left-content" style={{ display: "flex", justifyContent: "flex-start", width: "50%" }}>
                          <div className="details-left">{renderList(m, "list-left")}</div>
                          {renderCard(m, { width: "100%", marginRight: "9%" })}
                        </div>
                        <div className="timeline-details" style={{ width: "35%", marginLeft: "18%" }} id={`details-${m._id}`}>
                          <p>{m.overview}</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p style={{ textAlign: "center", color: "lightgrey", fontSize: "20px" }}>Nothing found</p>
          )}
        </div>
      </section>
    </div>
  );
}
