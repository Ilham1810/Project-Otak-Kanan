import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import ImageDark from '../assets/img/login-office.jpeg';
import ImageLight from '../assets/img/login-office.jpeg';
import { Label, Input, Button } from '@windmill/react-ui';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Check if the user is already logged in
  React.useEffect(() => {
    if (localStorage.getItem('token')) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login', {
        email,
        password,
      });

      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/admin');
    } catch (error) {
      setError('Login failed. Please check your email and password.');
      console.error('Login error', error);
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
              <h1 className="mb-4 text-xl font-semibold text-gray-700 light:text-gray-200">Login</h1>
              <form onSubmit={handleSubmit}>
                <Label>
                  <span>Email</span>
                  <Input
                    className="mt-1 rounded-lg p-2"
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Label>
  
                <Label className="mt-4">
                  <span>Password</span>
                  <Input
                    className="mt-1 rounded-lg p-2"
                    type="password"
                    placeholder="****"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Label>
  
                {error && (
                  <div className="mt-4 text-red-600 light:text-red-400">
                    {error}
                  </div>
                )}
  
                <Button type="submit" className="mt-4" block disabled={loading}>
                  {loading ? 'Logging in...' : 'Log in'}
                </Button>
              </form>
              <div className="mt-4 text-center">
                <h1 className="text-gray-700 light:text-gray-200">
                  Doesn't have an account yet?{' '}
                  <a href='/register' className="text-blue-600 light:text-blue-400 underline">
                    Register
                  </a>
                </h1>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
  
}

export default Login;