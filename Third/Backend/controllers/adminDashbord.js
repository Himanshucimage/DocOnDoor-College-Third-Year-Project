const Record = require('../Model/userdata');  // Use the same name you use below
const Model = require('../Model/dataBaseModel'); // Ensure this is the correct model for your records

exports.bargraph = async (req, res) => {
  try {
    // MongoDB aggregation to group by month and count
    const data = await Record.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" }, // group by month number (1-12)
          count: { $sum: 1 },
        },
      },
      {
        $sort: { "_id": 1 }, // sort by month ascending
      },
    ]);

    // Convert month number to month name
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const formattedData = data.map(item => ({
      name: monthNames[item._id - 1], // month name from month number
      value: item.count,
    }));
     console.log("Formatted bar graph data:", formattedData);
    res.json(formattedData);
  } catch (error) {
    console.error('Error fetching aggregated data:', error);
    res.status(500).json({ error: 'Server error' });
  }
};




exports.bargraphByDay = async (req, res) => {
  try {
    // Aggregation: group by day of the week (1 = Sunday, 7 = Saturday)
    const data = await Record.aggregate([
      {
        $group: {
          _id: { $dayOfWeek: "$createdAt" }, // day of week: 1 (Sun) to 7 (Sat)
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 }, // Sort Sunday → Saturday
      },
    ]);

    // Map day numbers to names
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const formattedData = data.map(item => ({
      name: dayNames[item._id - 1], // $dayOfWeek returns 1–7, JavaScript array is 0–6
      value: item.count,
    }));

    res.json(formattedData);
  } catch (error) {
    console.error('Error fetching daily data:', error);
    res.status(500).json({ error: 'Server error' });
  }
};




exports.getCityCounts = async (req, res) => {
  try {
    const cityCounts = await Record.aggregate([
      {
        $group: {
          _id: "$city",
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          name: "$_id",   // frontend expects "name" for recharts
          value: "$count" // recharts expects "value"
        }
      }
    ]);

    res.status(200).json(cityCounts);
  } catch (error) {
    console.error("Error counting cities:", error);
    res.status(500).json({ error: "Failed to fetch city counts" });
  }
};


exports.getServiceCountByMonth = async (req, res) => {
  try {
    const serviceCounts = await Record.aggregate([
      {
        $group: {
          _id: {
            month: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
            service: "$service",
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          month: "$_id.month",
          service: "$_id.service",
          count: 1,
        },
      },
      {
        $sort: { month: 1 },
      },
    ]);

    res.status(200).json(serviceCounts);
  } catch (error) {
    console.error("Error fetching service counts by month:", error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
};



exports.getServiceTreemapData = async (req, res) => {
  try {
    const data = await Record.aggregate([
      {
        $group: {
          _id: "$service",
          size: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          name: "$_id",
          size: 1
        }
      },
      {
        $sort: { size: -1 } // optional, to sort by count descending
      }
    ]);

    res.status(200).json(data);
  } catch (error) {
    console.error("Treemap fetch error:", error);
    res.status(500).json({ error: "Failed to get service treemap data" });
  }
};


exports. countDistinctUsers= async(req,res)=> {
  try {
    const result = await Model.aggregate([
      {
        $group: {
          _id: "$email"   // group by user email (unique user)
        }
      },
      {
        $count: "distinctUserCount"
      }
    ]);
    
    console.log(result[0]?.distinctUserCount || 0);
    return result[0]?.distinctUserCount || 0;
  } catch (error) {
    console.error("Aggregation error:", error);
  }
}