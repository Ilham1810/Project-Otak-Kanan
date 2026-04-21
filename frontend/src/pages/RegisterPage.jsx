import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Label, Input, Button, Alert } from '@windmill/react-ui';

import ImageDark from '../assets/img/login-office.jpeg';
import ImageLight from '../assets/img/login-office.jpeg';


function Register() {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        if (password !== passwordConfirmation) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/register', {
                name,
                role,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            localStorage.setItem('token', response.data.access_token);
            navigate('/admin');
        } catch (error) {
            setError('Registration failed. Please try again.');
            console.error('Registration failed', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center min-h-screen p-6 bg-gray-50 light:bg-gray-900">
            <div className="flex-1 h-full max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-xl light:bg-gray-800">
                <div className="flex flex-col overflow-y-auto md:flex-row">
                    <div className="h-32 md:h-auto md:w-1/2">
                        <img
                            aria-hidden="true"
                            className="object-cover w-full h-full light:hidden"
                            src={ImageLight}
                            alt="Office"
                        />
                        <img
                            aria-hidden="true"
                            className="hidden object-cover w-full h-full light:block"
                            src={ImageDark}
                            alt="Office"
                        />
                    </div>
                    <main className="flex items-center justify-center p-6 sm:p-12 md:w-1/2">
                        <div className="w-full">
                            <h1 className="mb-4 text-xl font-semibold text-gray-700 light:text-gray-200">Register</h1>
                            {error && <Alert type="danger">{error}</Alert>}
                            <form onSubmit={handleSubmit}>
                                <Label>
                                    <span>Name</span>
                                    <Input
                                        className="mt-1 rounded-lg p-2 #f0f8ff"
                                        type="text"
                                        placeholder="Your Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </Label>

                                <Label className="mt-4">
                                    <span>Role</span>
                                    <Input
                                        className="mt-1 rounded-lg p-2 #f0f8ff"
                                        type="text"
                                        placeholder="Your Role"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    />
                                </Label>

                                <Label className="mt-4">
                                    <span>Email</span>
                                    <Input
                                        className="mt-1 rounded-lg p-2 #f0f8ff"
                                        type="email"
                                        placeholder="email@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </Label>

                                <Label className="mt-4 ">
                                    <span>Password</span>
                                    <Input
                                        className="mt-1 rounded-lg p-2 #f0f8ff"
                                        type="password"
                                        placeholder="**"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </Label>

                                <Label className="mt-4">
                                    <span>Confirm Password</span>
                                    <Input
                                        className="mt-1 rounded-lg p-2 #f0f8ff"
                                        type="password"
                                        placeholder="********"
                                        value={passwordConfirmation}
                                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                                    />
                                </Label>

                                <Button type="submit" className="mt-4" block disabled={loading}>
                                    {loading ? 'Registering...' : 'Register'}
                                </Button>
                            </form>
                        </div>
                    </main>
                </div>
            </div>
        </div>

    );
}

export default Register;