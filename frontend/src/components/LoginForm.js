import React, { useState } from 'react';

export default function LoginForm({ onSwitchToRegister, onLogin, isLoading }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        className="w-full border px-3 py-2 rounded"
        value={username}
        onChange={e => setUsername(e.target.value)}
        disabled={isLoading}
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full border px-3 py-2 rounded"
        value={password}
        onChange={e => setPassword(e.target.value)}
        disabled={isLoading}
      />
      <div className="flex items-center justify-between">
        <label className="flex items-center text-sm">
          <input type="checkbox" className="mr-1" disabled={isLoading} />
          Remember me
        </label>
        <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
      </div>
      <button
        type="submit"
        className={`w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </button>
      <p className="text-sm text-center">
        Not a member? <span className="text-blue-600 hover:underline cursor-pointer" onClick={onSwitchToRegister}>Register</span>
      </p>
    </form>
  );
}