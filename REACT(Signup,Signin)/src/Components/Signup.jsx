import { useState } from 'react';
function Signup(){

    let [Username,setUsername]=useState("");
    let [Email,setEmail]=useState("");
    let [Password,setPassword]=useState("");
    let [Message,setMessage]=useState("");

    let getData=()=>{
        let user= JSON.parse(localStorage.getItem("Username"));
        let email = JSON.parse(localStorage.getItem("Email"));
        let pass= JSON.parse(localStorage.getItem("Password"));
    }

    function handleSubmit(e){
        e.preventDefault();
        if(Password.length > 6 ){
            setMessage("Signup Successful");
        }
        else if(Username === "" || Email === "" || Password === ""){
            setMessage("Please fill in all fields");
        }
        else{
            setMessage("Password must be at least 6 characters long");
        }
    }

    localStorage.setItem("Username", JSON.stringify(Username));
    localStorage.setItem("Email", JSON.stringify(Email));
    localStorage.setItem("Password", JSON.stringify(Password));

    getData();

    return (
        <>
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                <h2 className="text-3xl font-bold text-center mb-6">
                    Sign Up
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1 font-medium">Username</label>
                        <input
                            type="text"
                            value={Username}
                            onChange={(e)=>setUsername(e.target.value)}
                            className="w-full border-2 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <input
                            type="email"
                            value={Email}
                            onChange={(e)=>setEmail(e.target.value)}
                            className="w-full border-2 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            onChange={(e)=>setPassword(e.target.value)}
                            className="w-full border-2 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                    >
                        Signup
                    </button>

                    <p className="text-center text-sm font-medium text-green-700">
                        {Message}
                    </p>

                </form>
            </div>
        </div>
        </>
    )
}

export default Signup;