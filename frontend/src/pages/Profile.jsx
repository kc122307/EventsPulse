import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import ImageUpload from '../components/ImageUpload';
import { LucideUser, LucideMail, LucideCamera, LucideSave, LucideBriefcase, LucideShieldCheck, Radio, Zap, Sparkles, Navigation } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setBio(user.bio || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  const saveProfile = async () => {
    try {
      const { data } = await api.put('/auth/me', { name, bio, avatar });
      setUser(data);
      toast.success('Bio-Resonance Auto-Synchronized.');
    } catch (error) {
      toast.error('Synchronization Error: Signal Refused.');
    }
  };

  return (
    <div className="min-h-screen py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Mesh Atmosphere */}
      <div className="mesh-overlay opacity-30 fixed inset-0 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        <header className="space-y-6">
            <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 text-secondary"
            >
                 <Radio className="w-5 h-5 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Identity Sync Terminal v2.0</span>
            </motion.div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                <div className="space-y-4">
                    <h1 className="text-6xl md:text-8xl font-black font-heading uppercase italic tracking-tighter leading-none">
                        Personal <br /> <span className="text-secondary italic">Spectrum</span>
                    </h1>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] max-w-sm">
                        Absolute synchronization of your bio-resonance and identity markers in the urban grid.
                    </p>
                </div>
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/20 border-l border-white/5 pl-8">
                     <Navigation className="w-4 h-4" />
                     <span>Signal Auth Active</span>
                     <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Avatar Sync Hub */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-1"
          >
            <div className="glass-card p-10 border-white/5 bg-card/60 backdrop-blur-3xl shadow-2xl flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-white/5">
                   <Sparkles className="w-16 h-16" />
              </div>

              <div className="relative group mb-10">
                <div className="w-48 h-48 rounded-[3.5rem] overflow-hidden p-[3px] bg-linear-to-br from-secondary/40 via-transparent to-transparent group-hover:from-secondary transition-all duration-700">
                    <div className="w-full h-full rounded-[3.4rem] overflow-hidden bg-background">
                        <img 
                            src={avatar || `https://ui-avatars.com/api/?name=${name}&background=00d4ff&color=fff&size=512&bold=true`} 
                            alt={name}
                            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                        />
                    </div>
                </div>
                <div className="absolute inset-0 bg-secondary/10 rounded-[3.5rem] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm pointer-events-none">
                  <LucideCamera size={40} className="text-white drop-shadow-xl" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-background border border-secondary/20 rounded-full flex items-center justify-center text-secondary shadow-lg">
                     <Zap size={20} className="animate-pulse" />
                </div>
              </div>

              <h3 className="text-3xl font-black font-heading uppercase italic tracking-tighter text-white text-center">{name}</h3>
              <p className="text-[10px] font-black uppercase text-secondary tracking-[0.4em] mb-10 pt-2">{user?.role} Spectrum</p>
              
              <div className="w-full space-y-4">
                <div className="flex items-center gap-4 p-5 glass-card bg-white/[0.03] border-white/5">
                  <LucideMail size={16} className="text-secondary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40 truncate">{user?.email}</span>
                </div>
                <div className="flex items-center gap-4 p-5 glass-card bg-white/[0.03] border-white/5">
                  {user?.role === 'organizer' ? <LucideBriefcase size={16} className="text-primary" /> : <LucideUser size={16} className="text-secondary" />}
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/40 capitalize">{user?.role} Access Mode</span>
                </div>
                <div className="flex items-center gap-4 p-5 bg-green-500/5 rounded-2xl border border-green-500/10">
                  <LucideShieldCheck size={16} className="text-green-500" />
                  <span className="text-[10px] font-black uppercase text-green-500/60 tracking-[0.2em]">Signal Identity Verified</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resonance Sync Module */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-12 md:p-20 border-white/5 bg-card/60 backdrop-blur-3xl shadow-2xl space-y-12">
              <div className="space-y-12">
                <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-1">Identity Marker</Label>
                  <div className="relative group/input">
                    <LucideUser className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-secondary transition-colors" size={24} />
                    <Input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={() => saveProfile()}
                      placeholder="Synchronize name..."
                      className="h-20 pl-16 rounded-3xl bg-white/5 border-white/10 text-xl font-heading font-black italic tracking-tight focus:border-secondary/40 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-1">Bio-Resonance Log</Label>
                  <textarea 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    onBlur={() => saveProfile()}
                    placeholder="Establish your signal narrative..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl px-8 py-6 text-lg font-medium text-white placeholder:text-white/5 focus:border-secondary/40 focus:bg-white/[0.05] outline-none min-h-[160px] transition-all"
                  />
                </div>

                <div className="space-y-6">
                  <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-1">Visual ID Endpoint</Label>
                  <ImageUpload 
                    value={avatar} 
                    onChange={async (newAvatarUrl) => {
                      setAvatar(newAvatarUrl);
                      // Auto-sync the avatar immediately
                      try {
                        const { data } = await api.put('/auth/me', { name, bio, avatar: newAvatarUrl });
                        setUser(data);
                        toast.success('Bio-Resonance Auto-Synchronized.');
                      } catch (error) {
                        toast.error('Synchronization Error: Signal Refused.');
                      }
                    }} 
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Global Absolute Footer Badge */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 text-white/5 italic">
           <Zap className="w-3 h-3" />
           <span className="text-[8px] font-black uppercase tracking-[0.4em]">Identity Sync Terminal v2.0 Absolute</span>
      </div>
    </div>
  );
};

export default Profile;
