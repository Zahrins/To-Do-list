import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register({ setUser }) {
    const navigate = useNavigate();
    const [name, setName] = useState("");

    const handleSubmit = () => {
        const userData = {
            name,
            createdAt: new Date().toISOString(),
        };
        localStorage.setItem("userData", JSON.stringify(userData));
        if (setUser) setUser(userData);
        navigate('/dashboard');
    };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-center lg:justify-between min-h-screen bg-white">
        <div className='w-full lg:w-1/2 p-10 lg:m-20'>
            <div className='w-full max-w-md text-left mb-12'>
                <h1 className="text-3xl font-bold mb-2 text-[#5A7ACD]">Welcome to your focus space!</h1>
                <a className="text-gray-600 items-start">Let’s get to know you.</a>
            </div>

            <div className="w-full max-w-md flex mb-4">
                <span className="material-symbols-outlined text-gray-400 mt-2 mr-2">person</span>
                <input onChange={(e) => setName(e.target.value)} type="text" placeholder="Your Name" className="w-full p-2 mb-1 border-b border-gray-200 text-[14px] focus:outline-none foucus:ring-0 focus:border focus:border-gray-200 focus:rounded-2xl" />
            </div>

            <div className="w-full max-w-md flex mb-4">
                <span className="material-symbols-outlined text-gray-400 mt-2 mr-2">email</span>
                <input type="email" placeholder="Your Email" className="w-full p-2 mb-1 border-b border-gray-200 text-[14px] focus:outline-none foucus:ring-0 focus:border focus:border-gray-200 focus:rounded-2xl" />
            </div>

            <div className='flex justify-center mt-8'>
                <button onClick={handleSubmit} className="relative w-1/2 bg-[#fea84c] text-white py-2 rounded-3xl flex items-center justify-center">
                    <span>Get Started</span>
                    <span className="material-symbols-outlined absolute right-2">
                        arrow_circle_right
                    </span>
                </button>
            </div>
        </div>

        <div className='hidden lg:block lg:w-1/2'>
            <div>
                <img src="src/img/premium_photo-1705178701080-1e0eae873f7e.avif" alt="Register Illustration" />
            </div>
        </div>

    </div>
  );
}

export default Register;