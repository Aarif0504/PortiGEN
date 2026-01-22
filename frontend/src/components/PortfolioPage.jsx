import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import html2pdf from "html2pdf.js";

function PortfolioPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/portfolio/${id}`)
      .then((res) => setData(res.data))
      .catch(() => alert("Portfolio not found"));
  }, [id]);

  const downloadPDF = () => {
    const element = document.getElementById("portfolio-content");

    // 👉 Enable PDF mode (fix gradient text issue)
    element.classList.add("pdf-mode");

    html2pdf()
      .from(element)
      .set({
        margin: 0.5,
        filename: `${data.name}_Portfolio.pdf`,
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .save()
      .then(() => {
        // 👉 Disable PDF mode after download
        element.classList.remove("pdf-mode");
      });
  };

  if (!data) return <p>Loading portfolio...</p>;

  return (
    <>
      {/* DOWNLOAD BUTTON (NOT INCLUDED IN PDF) */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <button
          onClick={downloadPDF}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: "#2563eb",
            color: "white",
          }}
        >
          Download PDF
        </button>
      </div>

      {/* PDF CONTENT */}
      <div
        id="portfolio-content"
        className={`portfolio ${data.template}`}
      >
        {/* HERO */}
        <div className="hero">
          <h1 className="brand">PortiGEN</h1>
          <p className="tagline">Generate your portfolio in seconds</p>
        </div>

        {/* USER INFO */}
        <h2 style={{ textAlign: "center" }}>{data.name}</h2>
        <p style={{ textAlign: "center" }}>{data.about}</p>

        {/* SKILLS */}
        <div className="section">
          <h3>Skills</h3>
          <ul>
            {data.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>

        {/* PROJECTS */}
        <div className="section">
          <h3>Projects</h3>
          <ul>
            {data.projects.map((project, i) => (
              <li key={i}>{project}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default PortfolioPage;
