import { useEffect, useState } from "react";
import axios from "axios";
import AgeChart from "./components/AgeChart";

const FHIR_BASE = "https://hapi.fhir.org/baseR4"; // demo FHIR server

function App() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get(`${FHIR_BASE}/Patient?_count=20`).then(res => {
      setPatients(res.data.entry || []);
    });
  }, []);

  return (
    <div className="container">
      <div className="grid-3">
        <div className="header">FHIR Dashboard</div>

        {/* Patients list */}
        <div className="card">
          <h2>Patients</h2>
          <ul>
            {patients.map((p, i) => (
              <li key={i}>
                {p.resource.name?.[0]?.given?.[0]} {p.resource.name?.[0]?.family}
              </li>
            ))}
          </ul>
        </div>

        {/* Age distribution chart */}
        <div className="card" style={{ gridColumn: "span 2" }}>
          <AgeChart patients={patients} />
        </div>
      </div>
    </div>
  );
}

export default App;
