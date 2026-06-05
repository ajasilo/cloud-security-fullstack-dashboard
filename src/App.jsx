import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [apiStatus, setApiStatus] = useState("Connecting...");

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setApiStatus("Connected");
      })
      .catch(() => {
        setApiStatus("API Offline");
      });
  }, []);

  const totalUsers = users.length;
  const mfaEnabled = users.filter((user) => user.mfa === "Enabled").length;
  const mfaDisabled = users.filter((user) => user.mfa === "Disabled").length;
  const highRisk = users.filter(
    (user) => user.risk === "High" || user.risk === "Critical"
  ).length;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <p style={styles.kicker}>FULL STACK CLOUD SECURITY PROJECT</p>
            <h1 style={styles.title}>Cloud Security Full Stack Dashboard</h1>
            <p style={styles.subtitle}>
              React Frontend connected to Node.js + Express AWS IAM Audit API.
            </p>
          </div>

          <div style={styles.apiBox}>
            <span>Backend API</span>
            <strong>{apiStatus}</strong>
            <small>http://localhost:5000/users</small>
          </div>
        </header>

        <section style={styles.kpiGrid}>
          <Kpi title="Total IAM Users" value={totalUsers} />
          <Kpi title="MFA Enabled" value={mfaEnabled} green />
          <Kpi title="MFA Disabled" value={mfaDisabled} red />
          <Kpi title="High Risk Users" value={highRisk} orange />
        </section>

        <section style={styles.architecture}>
          <div style={styles.archBox}>React Frontend</div>
          <div style={styles.arrow}>→</div>
          <div style={styles.archBox}>Fetch API</div>
          <div style={styles.arrow}>→</div>
          <div style={styles.archBox}>Node.js Backend</div>
          <div style={styles.arrow}>→</div>
          <div style={styles.archBox}>JSON Data</div>
        </section>

        <section style={styles.grid}>
          <div style={styles.panelLarge}>
            <h2>AWS IAM User Inventory</h2>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>MFA</th>
                  <th>Last Login</th>
                  <th>Risk</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.username}>
                    <td>{user.username}</td>
                    <td>{user.mfa}</td>
                    <td>{user.lastLogin}</td>
                    <td>
                      <span
                        style={{
                          ...styles.badge,
                          background: getRiskColor(user.risk),
                        }}
                      >
                        {user.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <p style={styles.empty}>
                No data loaded. Make sure backend API is running on port 5000.
              </p>
            )}
          </div>

          <div style={styles.panel}>
            <h2>Integration Summary</h2>
            <p>✅ React dashboard loaded</p>
            <p>✅ Express API connected</p>
            <p>✅ JSON response received</p>
            <p>✅ IAM data rendered dynamically</p>
            <p>✅ Full stack flow working</p>
          </div>
        </section>

        <section style={styles.bottomGrid}>
          <div style={styles.panel}>
            <h2>Security Use Case</h2>
            <p>
              This dashboard simulates IAM governance reporting using frontend
              visualization and backend API data.
            </p>
          </div>

          <div style={styles.panel}>
            <h2>Backend Endpoints</h2>
            <p>GET /</p>
            <p>GET /users</p>
            <p>GET /inactive-users</p>
            <p>GET /risk-summary</p>
          </div>

          <div style={styles.panel}>
            <h2>Next Deployment</h2>
            <p>Frontend: AWS S3 + CloudFront</p>
            <p>Backend: AWS EC2 or Elastic Beanstalk</p>
            <p>Monitoring: CloudWatch</p>
          </div>
        </section>

        <footer style={styles.footer}>
          React + Node.js + Express • Full Stack Cloud Security Dashboard
        </footer>
      </div>
    </div>
  );
}

function Kpi({ title, value, green, red, orange }) {
  return (
    <div style={styles.kpi}>
      <p>{title}</p>
      <h1
        style={{
          color: green ? "#16a34a" : red ? "#dc2626" : orange ? "#f59e0b" : "#2563eb",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

function getRiskColor(risk) {
  if (risk === "Critical") return "#dc2626";
  if (risk === "High") return "#f97316";
  if (risk === "Medium") return "#f59e0b";
  return "#10b981";
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#eef4ff",
    fontFamily: "Segoe UI, Arial, sans-serif",
    padding: "28px",
    color: "#0f172a",
  },
  container: {
    maxWidth: "1180px",
    margin: "0 auto",
  },
  header: {
    background: "white",
    borderRadius: "22px",
    padding: "28px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
    marginBottom: "18px",
  },
  kicker: {
    margin: 0,
    color: "#2563eb",
    fontWeight: "900",
    letterSpacing: "1px",
    fontSize: "13px",
  },
  title: {
    margin: "8px 0",
    fontSize: "34px",
    lineHeight: "1.15",
  },
  subtitle: {
    margin: 0,
    color: "#64748b",
  },
  apiBox: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "16px 22px",
    borderRadius: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    textAlign: "center",
    fontWeight: "800",
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "18px",
  },
  kpi: {
    background: "white",
    borderRadius: "18px",
    padding: "22px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(15,23,42,0.07)",
  },
  architecture: {
    background: "#0f172a",
    color: "white",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  archBox: {
    background: "#1e40af",
    padding: "12px 18px",
    borderRadius: "12px",
    fontWeight: "900",
  },
  arrow: {
    fontSize: "24px",
    fontWeight: "900",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "18px",
    marginBottom: "18px",
  },
  panel: {
    background: "white",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 10px 25px rgba(15,23,42,0.07)",
  },
  panelLarge: {
    background: "white",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 10px 25px rgba(15,23,42,0.07)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
    lineHeight: "2.8",
  },
  badge: {
    color: "white",
    padding: "7px 13px",
    borderRadius: "999px",
    fontWeight: "900",
  },
  empty: {
    textAlign: "center",
    color: "#dc2626",
    fontWeight: "800",
  },
  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "18px",
  },
  footer: {
    textAlign: "center",
    marginTop: "20px",
    color: "#64748b",
    fontWeight: "800",
  },
};

export default App;