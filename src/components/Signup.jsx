import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { auth } from "../config/firebase";

function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate(); // React Router navigation

    // Redirect logged-in users to home
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                navigate("/home");
            }
        });

        return () => unsubscribe(); // Cleanup on unmount
    }, [navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Password match check
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Create user with Firebase Auth
        createUserWithEmailAndPassword(auth, email, password)
            .then((res) => {
                console.log('User registered:', res.user);
                navigate('/login'); // Redirect to login after signup
            })
            .catch((err) => {
                console.error("Failed to add user:", err.message);
                setError(err.message);
            });
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="p-10 bg-white rounded-lg shadow-lg" style={{ width: "70%" }}>
                <h2 className="text-2xl font-bold mb-5 text-gray-800">Sign Up</h2>

                <div className="mb-4">
                    <label className="block text-gray-700">Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Confirm Password:</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="mt-1 p-2 w-full border rounded"
                    />
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                </div>

                <p
                    className='text-blue-600 cursor-pointer my-2'
                    onClick={() => navigate("/login")}
                >
                    Already have an account? Login here
                </p>

                <button
                    type="submit"
                    className="bg-orange-400 text-white py-2 px-4 rounded hover:bg-orange-600 transition duration-200 ease-in-out"
                >
                    Register
                </button>
            </form>
        </div>
    );
}

export default Signup;
