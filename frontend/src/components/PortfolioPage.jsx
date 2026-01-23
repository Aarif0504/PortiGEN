import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import html2pdf from "html2pdf.js";

function PortfolioPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://portigen-1.onrender.com/api/portfolio/${id}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Portfolio not found");
        setLoading(false);
      });
  }, [id]);

  const downloadPDF = () => {
    const element = document.getElementById("portfolio-content");

    // Fix gradient text issue in PDF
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
        element.classList.remove("pdf-mode");
      });
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading portfolio...</p>;
  }

  if (!data) {
    return <p style={{ textAlign: "center" }}>Portfolio not found</p>;
  }

  return (
    <>
      {/* DOWNLOAD BUTTON (NOT IN PDF) */}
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
