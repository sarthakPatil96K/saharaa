'use client';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useState } from 'react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-center mb-6">
            {isLogin ? 'Login to SAHARA' : 'Join SAHARA'}
          </h1>
          
          <form className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input type="text" placeholder="Enter your name" />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input type="email" placeholder="Enter your email" />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Input type="password" placeholder="Enter your password" />
            </div>
            
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <Input type="password" placeholder="Confirm your password" />
              </div>
            )}

            <Button type="submit" className="w-full">
              {isLogin ? 'Login' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary-600 hover:underline"
            >
              {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t">
            <Link href="/get-help">
              <Button variant="outline" className="w-full">
                Continue as Guest
              </Button>
            </Link>
            <p className="text-xs text-gray-500 text-center mt-2">
              Access basic resources without creating an account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}