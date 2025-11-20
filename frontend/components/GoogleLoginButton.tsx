"use client";

import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api';
import { toast } from 'sonner';

interface GoogleLoginButtonProps {
  text?: string;
}

export default function GoogleLoginButton({ text = "Sign in with Google" }: GoogleLoginButtonProps) {
  const router = useRouter();
  const { login, refreshUser } = useAuth();
  
  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      // Send Google token to backend
      interface LoginResponse {
        access: string;
        refresh: string;
        user: any;
      }
      const response = await apiClient.post<LoginResponse>('/auth/google/', {
        token: credentialResponse.credential
      });
      
      const { access, refresh, user } = response.data;
      
      // Store tokens
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      // Update auth context
      await refreshUser();
      
      toast.success(`Benvenuto, ${user.first_name || user.email}!`);
      router.push('/');
    } catch (error) {
      console.error('Google login error:', error);
      toast.error('Errore durante login con Google');
    }
  };
  
  const handleGoogleError = () => {
    toast.error('Login con Google annullato');
  };
  
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID || '';
  
  if (!clientId) {
    return null; // Don't render if no client ID
  }
  
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div className="w-full">
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          text={text as any}
          width="100%"
          theme="outline"
          size="large"
        />
      </div>
    </GoogleOAuthProvider>
  );
}
