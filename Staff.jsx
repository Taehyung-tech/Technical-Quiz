import { useEffect, useState } from "react";

function Staff() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5175/api/quiz/staff")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching staff data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3>Loading...</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Staff Dashboard</h2>

      {data.length === 0 ? (
        <p>No records found</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>College</th>
              <th>Place</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Total Time (sec)</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.college}</td>
                <td>{row.place}</td>
                <td>{row.start_time ? new Date(row.start_time).toLocaleString() : "-"}</td>
                <td>{row.end_time ? new Date(row.end_time).toLocaleString() : "-"}</td>
                <td>{row.total_time ?? "-"}</td>
                <td>{row.score ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Staff;
