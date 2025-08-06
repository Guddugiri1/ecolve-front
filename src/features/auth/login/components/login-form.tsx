"use client";
import CustomButton from '@/components/atoms/CustomButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { HiLockClosed, HiMail } from 'react-icons/hi';
import { useLogin } from '../services/login.hook';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const router = useRouter();
  const onSuccess = (data: any) => {
    if (data) {
      router.push('/');
      setEmail('');
      setPassword('');
    }
  };
  const { mutate: login, isPending: loading } = useLogin(onSuccess)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let payload = {
      login_email: email,
      login_password: password,
      keep_me_logged_in: true
    };
    login(payload)
  };

  return (
    <div className="min-h-fit py-10 flex items-center justify-center bg-background">
      <div className="bg-white p-4 sm:p-8 rounded-lg shadow-sm mx-2 sm:shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email
            </Label>
            <div className="relative">
              <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="pl-10"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <HiLockClosed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="pl-10"
                required
              />
            </div>
          </div>
          <CustomButton
            // loading={loading}
            loading={loading}
            title="Login"
            type="submit"
            className='w-full '
          />
          <div>
            <p className="text-sm text-center text-gray-500">
              Don't have an account?{' '}
              <Link href="/signin" className="text-blue-500 hover:underline">
                Register
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;