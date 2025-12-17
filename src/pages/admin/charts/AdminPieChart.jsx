import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminPieChart = ({ orders }) => {

  const statusCount = {
    pending: 0,
    delivered: 0,
    shipped: 0,
    cancelled: 0
  };

  orders.forEach(order => {
    statusCount[order.status]++;
  });

  const pieData = {
    labels: ["Pending", "Delivered", "Shipped", "Cancelled"],
    datasets: [
      {
        data: [
          statusCount.pending,
          statusCount.delivered,
          statusCount.shipped,
          statusCount.cancelled
        ],
        backgroundColor: ["#ffc107", "#28a745", "#0d6efd", "#dc3545"]
      }
    ]
  };

  return (
    <Pie data={pieData} />
  )
}

export default AdminPieChart