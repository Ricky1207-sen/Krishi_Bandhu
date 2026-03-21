
import React, { useState } from 'react';
import {
  AgriBotLeafLogoIcon,
  BackIcon,
  GoogleIcon,
  SpinnerIcon,
  UserIcon,
  CheckIcon
} from './icons/Icons';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';

interface LoginProps {
  onLogin: (userData: { name: string; email: string; picture: string }) => void;
  t: any;
  onBack?: () => void;
}

/* ======================================================
   INDIAN FARMER AVATARS (DiceBear v9 - Stable)
   ====================================================== */

const AVATARS = [
  {
    id: 'male',
    label: 'Male',
    url:
      'https://api.dicebear.com/9.x/adventurer/svg?' +
      'seed=IndianFarmerMale' +
      '&hair=short,shaggy' +
      '&skinColor=f2d6cb,d8b59c' +
      '&hairColor=2c1b18' +
      '&clothingColor=2f855a' +
      '&backgroundColor=b7e4c7'
  },
  {
    id: 'female',
    label: 'Female',
    url:
      'https://api.dicebear.com/9.x/adventurer/svg?' +
      'seed=IndianFarmerFemale' +
      '&hair=long,wavy' +
      '&skinColor=f2d6cb,d8b59c' +
      '&hairColor=3b2f2f' +
      '&clothingColor=ed8936' +
      '&backgroundColor=ffe8cc'
  }
];

export const Login: React.FC<LoginProps> = ({ onLogin, t, onBack }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [step, setStep] = useState<'login' | 'identity'>('login');
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0].url);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleGoogleLogin = async () => {
    setIsAuthenticating(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      onLogin({
        name: user.displayName || 'Farmer',
        email: user.email || '',
        picture: user.photoURL || '',
      });
    } catch (error: any) {
      console.error('Google sign-in failed:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed. Please try again.');
      } else if (error.code === 'auth/network-request-failed') {
        setAuthError('Network error. Please check your connection.');
      } else {
        setAuthError('Sign-in failed. Please try again or continue as guest.');
      }
      setIsAuthenticating(false);
    }
  };

  const handleFinalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onLogin({
      name: name.trim(),
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@krishibandhu.in`,
      picture: selectedAvatar
    });
  };

  const handleImageError = (id: string) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="flex min-h-screen items-center justify-center green-gradient-bg p-4 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse-slow"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mb-48 animate-pulse-slow"></div>

      <div className="w-full max-w-md relative z-10">

        {onBack && (
          <button
            onClick={onBack}
            className="absolute -top-12 left-0 flex items-center gap-2 text-text-secondary font-bold hover:text-primary transition-colors group"
          >
            <BackIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            {t.back || 'Back'}
          </button>
        )}

        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-down">
          <div className="relative inline-block">
            <AgriBotLeafLogoIcon className="h-20 w-20 mx-auto text-primary" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-75 animate-pulse"></div>
          </div>
          <h1 className="text-4xl font-black text-text-primary mt-6 tracking-tight">
            {t.loginWelcome}
          </h1>
          <p className="text-text-secondary mt-2 font-bold text-lg">
             Welcome Farmer 👋
          </p>
        </div>

        {/* Card */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-border-light animate-fade-in-up">

          {/* LOGIN STEP */}
          {step === 'login' && (
            <>
              <h2 className="text-xl font-black text-text-primary text-center mb-8 border-b border-border-light pb-4">
                Secure Access
              </h2>

              {authError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-bold text-center">
                  {authError}
                </div>
              )}

              <button
                onClick={handleGoogleLogin}
                disabled={isAuthenticating}
                className="w-full flex items-center justify-center gap-3 border-2 border-border-light py-4 rounded-2xl hover:bg-background/50 hover:border-primary transition-all duration-300 group active:scale-95"
              >
                {isAuthenticating ? (
                  <SpinnerIcon className="h-5 w-5 animate-spin text-primary" />
                ) : (
                  <GoogleIcon className="h-6 w-6 group-hover:scale-110 transition-transform" />
                )}
                <span className="font-black text-text-primary">
                  {isAuthenticating ? 'Connecting...' : 'Sign in with Google'}
                </span>
              </button>

              <div className="my-8 flex items-center gap-4 text-[10px] uppercase tracking-widest text-text-tertiary font-black">
                <div className="h-px flex-grow bg-border-light"></div>
                OR
                <div className="h-px flex-grow bg-border-light"></div>
              </div>

              <button
                onClick={() => setStep('identity')}
                className="w-full bg-primary/10 text-primary font-black py-4 rounded-2xl lg:hover:bg-primary/20 transition-all duration-300 active:scale-95 border border-primary/20"
              >
                Continue as Guest
              </button>
            </>
          )}

          {/* IDENTITY STEP */}
          {step === 'identity' && (
            <form onSubmit={handleFinalLogin}>
              <h2 className="text-xl font-black text-text-primary text-center mb-2">
                Select Your Profile
              </h2>
              <p className="text-sm text-center text-text-secondary font-bold mb-8">
                Choose an avatar and enter your name
              </p>

              {/* Avatars */}
              <div className="flex justify-center gap-12 mb-10">
                {AVATARS.map(avatar => (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar.url)}
                    className="flex flex-col items-center gap-3 group"
                  >
                    <div
                      className={`relative h-28 w-28 rounded-3xl border-4 overflow-hidden transition-all duration-500 ${
                        selectedAvatar === avatar.url
                          ? 'border-primary ring-8 ring-primary/5 scale-110 rotate-3 shadow-xl'
                          : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                      }`}
                    >
                      {imageErrors[avatar.id] ? (
                        <div className="flex h-full w-full items-center justify-center bg-gray-50 text-border-default">
                          <UserIcon className="h-12 w-12" />
                        </div>
                      ) : (
                        <img
                          src={avatar.url}
                          alt={avatar.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover bg-background-light transition-transform duration-700 group-hover:scale-110"
                          onError={() => handleImageError(avatar.id)}
                        />
                      )}

                      {selectedAvatar === avatar.url && (
                        <div className="absolute top-2 right-2 flex items-center justify-center">
                          <div className="bg-primary text-white rounded-lg p-1 shadow-lg animate-bounce-slow">
                            <CheckIcon className="h-4 w-4" />
                          </div>
                        </div>
                      )}
                    </div>

                    <span
                      className={`text-xs font-black tracking-[0.2em] uppercase transition-colors ${
                        selectedAvatar === avatar.url
                          ? 'text-primary'
                          : 'text-text-tertiary'
                      }`}
                    >
                      {avatar.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Name */}
              <div className="relative mb-6">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary/10 p-2 rounded-xl transition-colors group-focus-within:bg-primary/20">
                    <UserIcon className="h-5 w-5 text-primary" />
                </div>
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="What should we call you?"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full pl-16 pr-4 py-5 rounded-2xl bg-background-light/50 border-2 border-transparent focus:border-primary focus:bg-white outline-none font-black text-lg transition-all text-text-primary placeholder:text-text-tertiary/50 shadow-inner"
                />
              </div>

              <button
                type="submit"
                disabled={!name.trim()}
                className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
              >
                Enter Dashboard
              </button>

              <button
                type="button"
                onClick={() => setStep('login')}
                className="w-full mt-4 text-sm font-black text-text-tertiary hover:text-primary transition-colors uppercase tracking-widest"
              >
                Go Back
              </button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 bg-background-light rounded-full border border-border-light">
                <div className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse" />
                <p className="text-[10px] uppercase tracking-widest font-black text-text-primary">
                  Data Secure & Encrypted
                </p>
            </div>
            <p className="text-[10px] text-text-tertiary font-bold">
                Your data is safe & secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
