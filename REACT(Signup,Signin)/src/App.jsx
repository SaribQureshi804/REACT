import { useState } from 'react'
import './App.css'
import Signup from './Components/Signup.jsx'
import Login from './Components/Login.jsx'

function App() {

    return (
    
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            
            <div className="bg-white shadow-2xl rounded-2xl w-full max-w-6xl p-10">
                
                <h1 className="text-4xl font-bold text-center mb-10">
                    Welcome
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    <div className="border-r md:border-gray-300 pr-6">
                        <Signup />
                    </div>

                    <div className="pl-6">
                        <Login />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default App
