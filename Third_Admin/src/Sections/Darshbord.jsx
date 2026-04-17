import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import BarChartComponent from '../Graphs/Bar'
import DonutChart from '../Graphs/Donut'
import LineChartComponent from '../Graphs/Graph'
import AreaChartComponent from '../Graphs/Area'
import RadarChartComponent from '../Graphs/Radar'
import ScatterChartComponent from '../Graphs/Scatter'
import { useEffect,useState } from 'react'

const Darshbord = () => {
   const [data, setData] = useState([]);
   const [daydata, daysetData] = useState([]);
   const [City , setCity] = useState([]);
     useEffect(() => {
    // Fetch data from your backend API endpoint
    fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/bargraph`)  // Adjust URL if needed
      .then(res => res.json())
      
      // .then(jsonData => setData(jsonData))
        .then(jsonData => {
      console.log('Fetched data:', jsonData); // ✅ Now it logs the real data
      setData(jsonData);
    })
       
      .catch(err => console.error('Failed to fetch chart data:', err));
     
  }, []);

  useEffect(() => {
    // Fetch data from your backend API endpoint
    fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/bargraphByDay`)  // Adjust URL if needed
      .then(res => res.json())
      
      // .then(jsonData => setData(jsonData))
        .then(jsonData => {
      console.log('Fetched data:', jsonData); // ✅ Now it logs the real data
      daysetData(jsonData);
    })
       
      .catch(err => console.error('Failed to fetch chart data:', err));
     
  }, []);


   useEffect(() => {
    // Fetch data from your backend API endpoint
    fetch(`${import.meta.env.VITE_BACKEND_ENDPOINT}/citycounts`)  // Adjust URL if needed
      .then(res => res.json())
      
      // .then(jsonData => setData(jsonData))
        .then(jsonData => {
      console.log('Fetched data:', jsonData); // ✅ Now it logs the real data
      setCity(jsonData);
    })
       
      .catch(err => console.error('Failed to fetch chart data:', err));
     
  }, []);
  return (
    <>

      <div className='flex h-[100vh]  '>
        <Sidebar />
        <div className=' w-full h-full bg-gray-100 p-4'>
          <div className='flex h-[29%]'>
            <BarChartComponent data={data} />
            <DonutChart daydata={daydata} />
          </div>
          <div className='flex h-[29%] gap-7 mt-[40px]'>
           <LineChartComponent data={City}/>
           <AreaChartComponent/>

          </div>
          <div className='flex h-[29%] gap-7 mt-[40px]'>
           <RadarChartComponent/>
           {/* <ScatterChartComponent/> */}
           

          </div>
        </div>
        {/* <div className='flex  w-full h-screen bg-gray-100 p-4'>
      
      </div> */}
      </div>

    </>
  )
}

export default Darshbord