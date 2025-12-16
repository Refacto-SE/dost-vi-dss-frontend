'use client'

import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import DOSTlogo from '../../assets/images/dost.png'
import Image from 'next/image'

export default function LoginInterface(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

   const handleLogin = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

   console.log("login button clicked")
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0033A0] via-[#0033A0] to-[#CE1126]/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-white rounded-2xl p-2 flex items-center justify-center shadow-xl">
              <Image src={DOSTlogo} alt="DOSTlogo" className="w-full h-full object-contain"/>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">DOST Region VI</h1>
          <p className="text-white/90">Decision Support System</p>
          <p className="text-sm text-white/80 mt-1">SETUP Program Evaluation Platform</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access the evaluation dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              {error && (
                <Alert className="border-[#CE1126] bg-red-50">
                  <AlertDescription className="text-[#CE1126]">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full h-11 bg-[#0033A0] hover:bg-[#0033A0]/90"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

              <div className="text-center">
                <Button variant="link" className="text-[#0033A0] p-0">
                  Forgot password?
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-white/90">
            © 2025 Department of Science and Technology Region VI
          </p>
        </div>
      </div>
    </div>
  );
    
}