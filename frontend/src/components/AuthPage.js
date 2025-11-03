import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { login } from '../services/api';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (username, password) => {
    try {
      setError('');
      setIsLoading(true);
      console.log('Starting login process...');
      
      const response = await login(username, password);
      console.log('Login successful, response:', response);
      
      if (response.access_token) {
        console.log('Token received, navigating to home...');
        navigate('/home');
      } else {
        console.error('No access token in response');
        setError('Login failed: No access token received');
      }
    } catch (err) {
      console.error('Login error in AuthPage:', err);
      setError(
        err.response?.data?.detail || 
        err.message || 
        'An error occurred during login'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <div className="flex mb-6">
          <button
            className={`flex-1 py-2 font-bold rounded-l ${isLogin ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 font-bold rounded-r ${!isLogin ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>
        {error && <div className="text-red-500 text-center mb-2">{error}</div>}
        {isLogin ? (
          <LoginForm 
            onSwitchToRegister={() => setIsLogin(false)} 
            onLogin={handleLogin}
            isLoading={isLoading}
          />
        ) : (
          <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
}