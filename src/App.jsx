// // 


// // 
// import React, { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   const increment = () => setCount(prev => prev + 1);
//   const decrement = () => setCount(prev => prev - 1);
//   const reset = () => setCount(0);

//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h1>Count: {count}</h1>

//       <button onClick={increment}>Increment</button>
//       <button onClick={decrement} style={{ margin: "0 10px" }}>
//         Decrement
//       </button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

import React, { useState , useEffect  } from 'react';
import axios from 'axios';

function ExcuserComponent() {
    const [excuseCat, setExcuse] = useState("");
    const [dataObj , setDataObj] = useState({});
    
    const apiCall = async () => {
        const response = await axios.get(`https://excuser-three.vercel.app/v1/excuse/${excuseCat}`);
        setDataObj(response.data[0]);
    }

    useEffect(() => {
        apiCall();
    }, [excuseCat]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <div className="flex gap-4 mb-6">
            <button onClick={()=>setExcuse("gaming")} className="px-4 py-2 rounded">Gaming</button>
            <button onClick={()=>setExcuse("office")} className="px-4 py-2 rounded">Office</button>
            <button onClick={()=>setExcuse("family")} className="px-4 py-2 rounded">Family</button>
            <button onClick={()=>setExcuse("party")} className="px-4 py-2 rounded">Party</button>
        </div>
        <div className="bg-white shadow-lg rounded-lg p-6 w-80 text-center">
            <h1>Category : {dataObj.category}</h1>
            <h1>Excuse : {dataObj.excuse}</h1>
            <h1>Id : {dataObj.id}</h1>
        </div>
    </div>
  )
}

export default ExcuserComponent