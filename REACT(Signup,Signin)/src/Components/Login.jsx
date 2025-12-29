import { useState } from "react";   

function Login() {
    let [Email, setEmail] = useState("");
    let [Password, setPassword] = useState("");
    let [Message, setMessage] = useState("");

    let getData = () => {
        let email = JSON.parse(localStorage.getitems("Email"));
        let pass = JSON.parse(localStorage.getitems("Password"));
        return;
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (savedUser === null || savedPass === null) {
            setMessage("No user found. Please signup first.");
            return;
        }
        if (setEmail === "" && setPassword === "") {
            setMessage("Please fill in all fields");
        }
        else if (Password.length < 6 && !Email.includes("@")) {
            setMessage("Email or Password is invalid");
        }
        else {
            setMessage("Login Successful");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                
                <h2 className="text-3xl font-bold text-center mb-6">
                    Login Form
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <input
                            type="email"
                            className="w-full border-2 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Password</label>
                        <input
                            type="password"
                            className="w-full border-2 rounded-lg p-2 focus:outline-none focus:border-blue-500"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Login
                    </button>

                    <p className="text-center text-sm font-medium text-green-600">
                        {Message}
                    </p>

                </form>
            </div>
        </div>
    );
}


export default Login;