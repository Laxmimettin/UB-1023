import { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import Layout from "../components/Layout";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement);

function Analytics() {
  const [dataCounts, setDataCounts] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/complaints").then((res) => {
      const counts = {};
      res.data.forEach((c) => {
        counts[c.category] = (counts[c.category] || 0) + 1;
      });
      setDataCounts(counts);
    });
  }, []);

  const data = {
    labels: Object.keys(dataCounts),
    datasets: [
      {
        label: "Complaints",
        data: Object.values(dataCounts),
        backgroundColor: "rgba(11, 61, 145, 0.8)",
      },
    ],
  };

  return (
    <Layout>
      <h2>📊 Complaint Analytics</h2>
      <Bar data={data} />
    </Layout>
  );
}

export default Analytics;
