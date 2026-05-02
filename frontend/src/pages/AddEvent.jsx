import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ImageUpload from '../components/ImageUpload';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  Zap, ArrowRight, ArrowLeft, Image as ImageIcon, MapPin, 
  Calendar, Clock, Radio, Sparkles, Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const AddEvent = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Music',
        date: '',
        time: '',
        locationName: '',
        city: '',
        latitude: '',
        longitude: '',
        image: '',
        price: 0,
        capacity: 0,
        externalLink: '',
        tags: ''
    });

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const LocationPicker = () => {
        useMapEvents({
            click: (e) => {
                const { lat, lng } = e.latlng;
                updateField('latitude', lat);
                updateField('longitude', lng);
            },
        });
        return (formData.latitude && formData.longitude) ? 
            <Marker position={[formData.latitude, formData.longitude]} /> : null;
    };

    const handlePublish = async () => {
        if (!formData.image) {
            toast.error('Visual Frequency Missing: Please upload an image.');
            return;
        }
        if (!formData.latitude || !formData.longitude) {
            toast.error('Geospatial Lock Failed: Please pin the location on the map.');
            return;
        }
        setLoading(true);
        try {
            const processedData = {
                ...formData,
                tags: formData.tags.split(',').map(t => t.trim()),
                start_time: new Date(`${formData.date}T${formData.time}`).toISOString()
            };

            await api.post('/events', processedData);
            toast.success('Frequency Published to the Spectrum!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Signal Interrupted: Failed to publish.');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { id: 1, title: 'Pulse Core', icon: Zap },
        { id: 2, title: 'Temporal Grid', icon: Clock },
        { id: 3, title: 'Geospatial', icon: MapPin },
        { id: 4, title: 'Final Scan', icon: Radio }
    ];

    return (
        <div className="min-h-screen pt-32 pb-40 relative px-6 md:px-12 flex flex-col items-center">
            {/* Mesh Atmosphere */}
            <div className="mesh-overlay opacity-30 fixed inset-0 pointer-events-none" />
            
            <div className="max-w-4xl w-full space-y-12 relative z-10">
                <header className="text-center space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-3 text-primary"
                    >
                         <Radio className="w-5 h-5 animate-pulse" />
                         <span className="text-[10px] font-black uppercase tracking-[0.5em]">Zenith Launcher v2.0</span>
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black font-heading uppercase italic tracking-tighter leading-none">
                        Establish <br /> <span className="text-primary italic">Frequency</span>
                    </h1>
                </header>

                <div className="grid grid-cols-4 gap-4 pb-12">
                     {steps.map((s) => (
                         <div key={s.id} className="space-y-4">
                            <div className={`h-1.5 rounded-full transition-all duration-700 ${step >= s.id ? 'bg-primary' : 'bg-white/5'}`} />
                            <div className="flex items-center gap-3">
                                 <s.icon className={`w-3 h-3 ${step >= s.id ? 'text-primary' : 'text-white/10'}`} />
                                 <span className={`text-[9px] font-black uppercase tracking-widest ${step >= s.id ? 'text-white' : 'text-white/10'}`}>
                                      {s.title}
                                 </span>
                            </div>
                         </div>
                     ))}
                </div>

                <main className="glass-card p-10 md:p-16 border-white/5 bg-background/60 backdrop-blur-3xl shadow-2xl space-y-10">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div 
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-4">
                                     <Label>Pulse Title</Label>
                                     <Input 
                                        placeholder="Cyberpunk Warehouse Rave..." 
                                        className="h-16 text-xl font-heading italic font-black"
                                        value={formData.title}
                                        onChange={e => updateField('title', e.target.value)}
                                     />
                                </div>
                                <div className="space-y-4">
                                     <Label>Description Burst</Label>
                                     <textarea 
                                        placeholder="An absolute high-energy frequency merge..." 
                                        className="w-full min-h-32 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-hidden focus:border-primary/50 transition-all outline-none"
                                        value={formData.description}
                                        onChange={e => updateField('description', e.target.value)}
                                     />
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                     <div className="space-y-4">
                                          <Label>Category Spectrum</Label>
                                          <select 
                                            className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-sm font-black uppercase tracking-widest focus:outline-hidden focus:border-primary/50 transition-all appearance-none outline-none cursor-pointer"
                                            value={formData.category}
                                            onChange={e => updateField('category', e.target.value)}
                                          >
                                               {['Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Health', 'Networking', 'Other'].map(c => (
                                                   <option key={c} value={c} className="bg-background">{c}</option>
                                               ))}
                                          </select>
                                     </div>
                                     <div className="space-y-4">
                                          <Label>Pulse Tags</Label>
                                          <Input 
                                            placeholder="techno, dark, elite" 
                                            className="h-14"
                                            value={formData.tags}
                                            onChange={e => updateField('tags', e.target.value)}
                                          />
                                     </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div 
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid grid-cols-2 gap-12"
                            >
                                <div className="space-y-8">
                                     <div className="space-y-4">
                                          <Label>Temporal Date</Label>
                                          <Input 
                                            type="date"
                                            className="h-14"
                                            value={formData.date}
                                            onChange={e => updateField('date', e.target.value)}
                                          />
                                     </div>
                                     <div className="space-y-4">
                                          <Label>Phase Time</Label>
                                          <Input 
                                            type="time"
                                            className="h-14"
                                            value={formData.time}
                                            onChange={e => updateField('time', e.target.value)}
                                          />
                                     </div>
                                </div>
                                <div className="space-y-8">
                                     <div className="space-y-4">
                                          <Label>Energy Capacity</Label>
                                          <Input 
                                            type="number"
                                            placeholder="500"
                                            className="h-14"
                                            value={formData.capacity}
                                            onChange={e => updateField('capacity', e.target.value)}
                                          />
                                     </div>
                                     <div className="space-y-4">
                                          <Label>Price Tier (₹)</Label>
                                          <Input 
                                            type="number"
                                            placeholder="0 = Free Pulse"
                                            className="h-14"
                                            value={formData.price}
                                            onChange={e => updateField('price', e.target.value)}
                                          />
                                     </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div 
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="grid grid-cols-2 gap-8">
                                     <div className="space-y-4">
                                          <Label>Resonance City (Optional)</Label>
                                          <Input 
                                            placeholder="Mumbai, Bangalore..." 
                                            className="h-14"
                                            value={formData.city}
                                            onChange={e => updateField('city', e.target.value)}
                                          />
                                     </div>
                                     <div className="space-y-4">
                                          <Label>Venue Identity (Optional)</Label>
                                          <Input 
                                            placeholder="Jio World, NCPA..." 
                                            className="h-14"
                                            value={formData.locationName}
                                            onChange={e => updateField('locationName', e.target.value)}
                                          />
                                     </div>
                                </div>
                                <div className="space-y-4">
                                     <Label>Geospatial Marker (Click on Map to Pin)</Label>
                                     <div className="h-[300px] rounded-3xl overflow-hidden border border-white/10 relative z-0">
                                         <MapContainer 
                                             center={[formData.latitude || 20.5937, formData.longitude || 78.9629]} 
                                             zoom={formData.latitude ? 14 : 4} 
                                             className="h-full w-full"
                                         >
                                             <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                                             <LocationPicker />
                                         </MapContainer>
                                     </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div 
                                key="step4"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-12"
                            >
                                <div className="space-y-4 text-center">
                                     <h3 className="text-3xl font-black font-heading uppercase italic tracking-tighter">Spectrum Identification</h3>
                                     <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">Provide the visual frequency URL for your pulse</p>
                                </div>
                                <div className="space-y-6">
                                     <ImageUpload value={formData.image} onChange={(url) => updateField('image', url)} />
                                     <Input 
                                        placeholder="External Ticket Gateway Link..." 
                                        className="h-20 rounded-3xl"
                                        value={formData.externalLink}
                                        onChange={e => updateField('externalLink', e.target.value)}
                                     />
                                </div>
                                <div className="pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                                     <div className="flex items-center gap-2 text-primary">
                                          <Sparkles className="w-5 h-5 animate-pulse" />
                                          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Signal Ready for Launch</span>
                                     </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="pt-12 flex justify-between items-center">
                        <button 
                            onClick={() => setStep(s => Math.max(1, s - 1))}
                            disabled={step === 1}
                            className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-widest transition-all ${step === 1 ? 'opacity-0' : 'text-white/40 hover:text-white'}`}
                        >
                            <ArrowLeft className="w-4 h-4" /> Pulse Return
                        </button>

                        {step < 4 ? (
                            <Button 
                                variant="elite"
                                onClick={() => setStep(s => Math.min(4, s + 1))}
                            >
                                Advance Signal <ArrowRight className="w-5 h-5 ml-3" />
                            </Button>
                        ) : (
                            <Button 
                                variant="elite"
                                onClick={handlePublish}
                                disabled={loading || !formData.image}
                                className="group"
                            >
                                {loading ? "Launching Pulse..." : "Establish Frequency"}
                                <Zap className={`w-5 h-5 ml-4 ${loading ? 'animate-spin' : 'animate-pulse'}`} />
                            </Button>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AddEvent;
