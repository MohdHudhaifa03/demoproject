// src/components/SignupForm.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface SignupData {
  name: string;
  age: string;
  email: string;
  phone_num: string;
  course: string;
  state: string;
  password: string;
}

interface ApiResponse {
  message: string;
  token?: string;
  user?: {
    id: number;
    name: string;
    email: string;
    age: string;
    phone_num: string;
    course: string;
    state: string;
  };
}

// Auth helpers
const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('authToken');
};

const setAuthToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token);
  }
};

const setCurrentUser = (user: any): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
};

// API base URL
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export default function SignupForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<SignupData>({
    name: '',
    age: '',
    email: '',
    phone_num: '',
    course: '',
    state: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // ✅ Redirect authenticated users to dashboard
    if (isAuthenticated()) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || 'Signup failed');
      }

      const data: ApiResponse = await response.json();
      console.log('Signup successful:', data);

      // if (data.token) setAuthToken(data.token);
      // if (data.user) setCurrentUser(data.user);

      // ✅ Redirect to login after successful signup
      router.push('/login');
    } catch (err) {
      console.error('Signup error details:', err);
      setError(
        err instanceof Error ? err.message : 'Signup failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign up for an account
          </h2>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name *
              </label>
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Age *
              </label>
              <input
                name="age"
                type="number"
                min="1"
                max="120"
                required
                value={formData.age}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email *
              </label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number *
              </label>
              <input
                name="phone_num"
                type="tel"
                pattern="[0-9]{10}"
                required
                value={formData.phone_num}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
                placeholder="Enter 10-digit phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Course *
              </label>
              <select
                name="course"
                required
                value={formData.course}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
              >
                <option value="">Select a course</option>
                <option value="full stack">Full Stack Development</option>
                <option value="frontend">Frontend Development</option>
                <option value="backend">Backend Development</option>
                <option value="data science">Data Science</option>
                <option value="machine learning">Machine Learning</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                State *
              </label>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
              >
                <option value="">Select a state</option>
                <option value="karnataka">Karnataka</option>
                <option value="kerala">Kerala</option>
                <option value="tamil nadu">Tamil Nadu</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="delhi">Delhi</option>
                {/* add other states as needed */}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password *
              </label>
              <input
                name="password"
                type="password"
                minLength={6}
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full border rounded-md px-3 py-2"
                placeholder="Enter your password"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Sign up'}
              </button>
            </div>

            <div className="text-center">
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-500"
              >
                Already have an account? Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
