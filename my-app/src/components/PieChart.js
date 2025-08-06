
import React from 'react';
import Chart from 'react-apexcharts';

const PieChart = () => {
  const data = [
    { status: "Pending", value: 20 },
    { status: "Completed", value: 50 },
    { status: "In Progress", value: 30 }
  ];

  
  const labels = data.map(item => item.status);
  const values = data.map(item => item.value);

  const options = {
    labels: labels,
    title: {
      text: 'Task Status Distribution'
    }
  };

  const series = values;

  return (
    <div>
      <Chart options={options} series={series} type="pie" width="500" />
    </div>
  );
};

export default PieChart;