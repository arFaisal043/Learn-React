import React, { useState } from 'react';
import axios from 'axios';

const Api_Call = () => {

    const [userData, setUserData] = useState([]);

    const getData = async () => {
        const response = await axios.get("https://picsum.photos/v2/list");
        console.log(response.data);
        setUserData(response.data);
    }
    
    return (
        <div>
            <button className='bg-blue-600 px-2 px-1 m-10 text-white' onClick={getData}>Get Data</button>
            {userData.map((val, idx) => {
                return (
                    <div className="bg-sky-300 text-black mt-0.5" key={idx}>
                        <h1 className="text-center">{val.author}</h1>
                    </div>
                )
            })}
        </div>
    );
};

export default Api_Call;