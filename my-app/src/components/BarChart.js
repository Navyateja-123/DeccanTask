import React from "react";
import Chart from 'react-apexcharts';
const BarChart=()=>{
    const data=[
        {month:"jan",sales:"500"},
        {month:"Feb",sales:"700"},
        {month:"Mar",sales:"600"},
        {month:"APr",sales:"900"},
        {month:"May",sales:"400"},
        {month:"jun",sales:"800"}
    ];
    const options={
        xaxis:{
            categories:data.map(item =>item.month)
        },
        title:{
        text:"Monthly sales Bar Chart"
        }
    };
    const series=[
        {
            name:"sales",
            data:data.map(item=>item.sales)
        }
    ];
    return(
        <div>
            <Chart options={options} series={series} type="bar" width="100%" height="200%"/>
        </div>
    );
};
export default BarChart;
