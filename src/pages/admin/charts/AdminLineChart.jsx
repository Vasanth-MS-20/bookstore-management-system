import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const AdminLineChart = ({ orders }) => {
  const ordersByDate = {};

  orders.forEach(order => {
    const date = order.createdAt.split("T")[0]; // yyyy-mm-dd
    ordersByDate[date] = (ordersByDate[date] || 0) + 1;
  });

  const labels = Object.keys(ordersByDate);
  const values = Object.values(ordersByDate);

  const data = {
    labels,
    datasets: [
      {
        label: "Orders",
        data: values,
        borderColor: "#0d6efd",
        fill: false
      }
    ]
  };

  return <Line data={data} />;
};

export default AdminLineChart;
