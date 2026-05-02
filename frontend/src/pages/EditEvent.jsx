import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../services/api';
import ImageUpload from '../components/ImageUpload';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import toast from 'react-hot-toast';
import { LucideChevronRight, LucideChevronLeft, LucideCheck, LucideMapPin, LucideClock, LucideInfo, LucideImage, LucideSave } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const schema = yup.object({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  time: yup.string().required('Time is required'),
  locationName: yup.string().notRequired(),
  city: yup.string().notRequired(),
  latitude: yup.number().required('Map pin is required'),
  longitude: yup.number().required('Map pin is required'),
  capacity: yup.number().typeError('Must be a number').min(0).default(0),
  price: yup.number().typeError('Must be a number').min(0).default(0),
  externalLink: yup.string().test('is-url', 'Must be a valid URL', value => !value || yup.string().url().isValidSync(value)),
  isOnline: yup.boolean(),
  tags: yup.string(),
  image: yup.string().required('Visual media is required'),
});

const EditEvent = () => {
  const { id } = useParams();
  const [step, setStep] = useState(1);
  const [imageUrl, setImageUrl] = useState('');
  const [marker, setMarker] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isValid } } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange'
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        reset({
          ...data,
          date: data.date.split('T')[0],
          tags: data.tags.join(', '),
          image: data.image
        });
        setImageUrl(data.image);
        setMarker([data.latitude, data.longitude]);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load event');
        navigate('/dashboard');
      }
    };
    fetchEvent();
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      const formattedData = {
        ...data,
        image: imageUrl,
        tags: data.tags ? data.tags.split(',').map(t => t.trim()) : []
      };
      await api.put(`/events/${id}`, formattedData);
      toast.success('Event updated successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to update event');
    }
  };

  const LocationPicker = () => {
    useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng;
        setMarker([lat, lng]);
        setValue('latitude', lat);
        setValue('longitude', lng);
      },
    });
    return marker ? <Marker position={marker} /> : null;
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-dark-900">
        <div className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const steps = [
    { title: 'Basics', icon: <LucideInfo size={18} /> },
    { title: 'Date & Time', icon: <LucideClock size={18} /> },
    { title: 'Location', icon: <LucideMapPin size={18} /> },
    { title: 'Media', icon: <LucideImage size={18} /> }
  ];

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-4">Edit <span className="text-accent-purple">Event</span></h1>
          
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-8 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 -z-10"></div>
            <div 
              className="absolute top-1/2 left-0 h-0.5 bg-accent-purple -translate-y-1/2 -z-10 transition-all duration-500"
              style={{ width: `${(step - 1) / (steps.length - 1) * 100}%` }}
            ></div>

            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  step > i + 1 ? 'bg-accent-purple border-accent-purple text-white' : 
                  step === i + 1 ? 'bg-dark-900 border-accent-purple text-accent-purple shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 
                  'bg-dark-900 border-white/10 text-gray-500'
                }`}>
                  {step > i + 1 ? <LucideCheck size={18} /> : s.icon}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${step === i + 1 ? 'text-white' : 'text-gray-600'}`}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-12 border-white/10 bg-white/[0.02]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400">Event Title</label>
                  <input {...register('title')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  {errors.title && <p className="text-xs text-red-400 font-bold">{errors.title.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400">Description</label>
                  <textarea {...register('description')} className="w-full bg-dark-800 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all min-h-[150px] font-medium" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Category</label>
                    <select {...register('category')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium appearance-none">
                      {['Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Health', 'Networking', 'Other'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Tags</label>
                    <input {...register('tags')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Date</label>
                    <input type="date" {...register('date')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Time</label>
                    <input type="time" {...register('time')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Capacity</label>
                    <input type="number" {...register('capacity')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400">Price (₹)</label>
                    <input type="number" {...register('price')} className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="h-[300px] rounded-3xl overflow-hidden glass-card border-white/10 relative">
                  <MapContainer center={marker || [20.5937, 78.9629]} zoom={12} className="h-full w-full">
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                    <LocationPicker />
                  </MapContainer>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <input {...register('locationName')} placeholder="Venue Name" className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none" />
                  <input {...register('city')} placeholder="City" className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none" />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 text-center">
                 <ImageUpload value={imageUrl} onChange={(val) => {
                   setImageUrl(val);
                   setValue('image', val, { shouldValidate: true });
                 }} />
                 {errors.image && <p className="text-xs text-red-500 font-bold mt-2">{errors.image.message}</p>}
                 
                 <div className="space-y-2 text-left pt-6">
                   <label className="text-sm font-bold text-gray-400">External Registration Link (Optional)</label>
                   <input {...register('externalLink')} placeholder="https://..." className="w-full bg-dark-800 border border-white/5 rounded-xl px-5 py-4 text-white outline-none focus:border-accent-purple/50 transition-all font-medium" />
                   {errors.externalLink && <p className="text-xs text-red-500 font-bold mt-2">{errors.externalLink.message}</p>}
                 </div>

                 {Object.keys(errors).length > 0 && (
                     <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20 text-red-400 text-sm font-bold mt-6 text-left">
                         <p className="mb-2">Please resolve these validation errors:</p>
                         <ul className="list-disc pl-5 space-y-1">
                           {Object.entries(errors).map(([field, error]) => (
                             <li key={field}><span className="capitalize">{field}</span>: {error.message}</li>
                           ))}
                         </ul>
                     </div>
                 )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/5">
            <button type="button" onClick={() => setStep(s => s - 1)} disabled={step === 1} className="flex items-center gap-2 text-gray-500 font-bold">
              <LucideChevronLeft size={20} /> Back
            </button>
            {step < 4 ? (
              <button type="button" onClick={() => setStep(s => s + 1)} className="bg-accent-purple text-white font-black py-4 px-10 rounded-2xl">
                Next <LucideChevronRight size={20} />
              </button>
            ) : (
              <button 
                type="submit" 
                disabled={!imageUrl}
                className="bg-accent-purple text-white font-black py-4 px-12 rounded-2xl flex items-center gap-2 disabled:opacity-50"
              >
                <LucideSave size={20} /> Save Changes
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;
