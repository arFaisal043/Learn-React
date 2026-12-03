import React, { useState } from 'react';

const Counter = () => {
    const [val, setVal] = useState(0);
    
      function increment() {
        setVal((val => val += 1))
      }
    
      return (
        <div className='m-10'>
          <h1>Count: {val}</h1>
          <button onClick={increment} className='bg-blue-600 px-2 py-1 text-white rounded'>Increment</button>
        </div>
      );
};

export default Counter;