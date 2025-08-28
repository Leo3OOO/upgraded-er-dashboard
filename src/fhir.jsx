import axios from "axios";

const FHIR_BASE = "https://hapi.fhir.org/baseR4"; // public demo server

export async function fetchPatients() {
    const res = await axios.get(`${FHIR_BASE}/Patient?_count=10`);
    return res.data;
}
