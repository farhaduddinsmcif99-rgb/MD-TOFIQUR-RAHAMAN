import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { GlassCard } from '../ui/GlassCard';
import { Zap } from 'lucide-react';

export const AuthModal = () => {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        await login(username, password);
      } else {
        await signup(username, password);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <GlassCard className="p-8 border-hype-primary/20">
          <div className="flex flex-col items-center gap-2 mb-8 text-center">
            <div className="w-12 h-12 bg-hype-blue rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,163,255,0.3)]">
              <Zap className="text-black fill-black" size={24} />
            </div>
            <h2 className="text-2xl font-black italic tracking-tighter text-white uppercase">
              {isLogin ? 'WELCOME BACK' : 'JOIN THE HYPE'}
            </h2>
            <p className="text-slate-400 text-sm">
              {isLogin ? 'The vibe missed you.' : 'Start your journey today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Username</label>
              <Input
                type="text"
                placeholder="your_legendary_name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Password (Optional)</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-hype-blue text-black hover:bg-hype-blue/90 h-12 font-black italic tracking-tight"
              isLoading={isLoading}
            >
              {isLogin ? 'SYNC UP' : 'GENERATE PROFILE'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs text-slate-400 hover:text-hype-blue transition-colors font-medium border-none bg-transparent cursor-pointer"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};
