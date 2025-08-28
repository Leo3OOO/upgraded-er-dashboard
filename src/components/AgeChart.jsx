import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function AgeChart({ patients }) {
    const now = new Date();
    const ageBuckets = { "0-18": 0, "19-35": 0, "36-60": 0, "60+": 0 };

    patients.forEach(p => {
        if (!p.resource.birthDate) return;
        const age = Math.floor(
            (now - new Date(p.resource.birthDate)) / (365.25 * 24 * 60 * 60 * 1000)
        );
        if (age <= 18) ageBuckets["0-18"]++;
        else if (age <= 35) ageBuckets["19-35"]++;
        else if (age <= 60) ageBuckets["36-60"]++;
        else ageBuckets["60+"]++;
    });

    const data = Object.entries(ageBuckets).map(([name, value]) => ({
        name,
        value,
    }));

    const colors = ["#60a5fa", "#34d399", "#facc15", "#f87171"];

    return (
        <div>
            <h2>Patient Age Distribution</h2>
            <PieChart width={400} height={300}>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                >
                    {data.map((entry, index) => (
                        <Cell key={index} fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </div>
    );
}
