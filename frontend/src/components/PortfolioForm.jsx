import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// ✅ Backend API URL (Render)
const API_BASE_URL = "https://portigen-1.onrender.com";

export default function PortfolioForm() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState("");
  const [projects, setProjects] = useState("");
  const [template, setTemplate] = useState("template1");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      about,
      skills: skills.split(",").map((s) => s.trim()),
      projects: projects.split(",").map((p) => p.trim()),
      template,
    };

    try {
      const res = await axios.post(
        `${API_BASE_URL}/api/portfolio`,
        payload
      );

      navigate(`/portfolio/${res.data._id}`);
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        {/* BRAND */}
        <h1 className="brand">PortiGEN</h1>
        <p className="tagline">
          Generate a professional portfolio in seconds
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            placeholder="About You"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={3}
          />

          <input
            placeholder="Skills (comma separated)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <input
            placeholder="Projects (comma separated)"
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
          />

          <select
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
          >
            <option value="template1">🌤 Light Template</option>
            <option value="template2">🌙 Dark Template</option>
          </select>

          <button type="submit">Generate Portfolio</button>
        </form>
      </div>
    </div>
  );
}
