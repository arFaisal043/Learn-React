import React, { useState } from 'react';

const Form1 = () => {

    const [username, setUsername ] = useState();
    const [email, setEmail ] = useState();

    function submitForm() {

    }

    return (
        <div className='m-10'>
            <form onSubmit={submitForm} className=''>
                <div className='px-2 py-1 border'>
                    <input onClick={username} type="text" placeholder='Enter your username'/>
                </div>
                <div className='px-2 py-1 border'>
                    <input type="text" placeholder='Enter your email' />
                </div>
                {/* <div className='px-2 py-1 border'>
                    <input type="text" placeholder='Enter your name' />
                </div>
                <div className='px-2 py-1 border'>
                    <input type="text" placeholder='Enter your name' />
                </div>
                <div className='px-2 py-1 border'>
                    <input type="text" placeholder='Enter your name' />
                </div>
                <div className='px-2 py-1 border'>
                    <input type="text" placeholder='Enter your name' />
                </div> */}

                <button onClick={submitForm} className='bg-blue-600 px-2 py-1 text-white'>Submit</button>
            </form>
        </div>
    );
};

export default Form1;