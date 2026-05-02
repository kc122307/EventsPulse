import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { LucideUpload, LucideX, LucideImage, LucideLoader2, LucideLink } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ImageUpload = ({ value, onChange, uploadEndpoint = '/events/upload-image' }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' or 'url'
  const [tempUrl, setTempUrl] = useState('');

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      return toast.error('File too large (max 5MB)');
    }

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);
    console.log('🚀 [ImageUpload] Starting upload for:', file.name);
    
    try {
      const { data } = await api.post(uploadEndpoint, formData);
      console.log('✅ [ImageUpload] Upload success:', data.url);
      onChange(data.url);
      toast.success('Image uploaded!');
    } catch (error) {
      console.error('❌ [ImageUpload] Upload failed:', error.response?.data || error.message);
      toast.error('Upload failed. Try again.');
    } finally {
      setIsUploading(false);
    }
  }, [onChange, uploadEndpoint]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
    disabled: isUploading
  });

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!tempUrl.trim()) return;
    onChange(tempUrl);
    setTempUrl('');
    toast.success('Image URL set!');
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 p-1 bg-dark-800 rounded-lg w-max border border-white/5">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold transition-all ${
            activeTab === 'upload' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <LucideUpload size={14} /> Upload File
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold transition-all ${
            activeTab === 'url' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <LucideLink size={14} /> Image URL
        </button>
      </div>

      {value ? (
        <div className="relative group rounded-2xl overflow-hidden border-2 border-accent-purple ring-4 ring-accent-purple/10 max-w-md mx-auto aspect-video shadow-2xl">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
            <button
              type="button"
              onClick={() => onChange('')}
              className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition-all hover:scale-110 shadow-xl"
            >
              <LucideX size={24} />
            </button>
          </div>
        </div>
      ) : activeTab === 'upload' ? (
        <div
          {...getRootProps()}
          className={`relative h-64 border-2 border-dashed rounded-3xl transition-all flex flex-col items-center justify-center p-8 bg-dark-800/50 hover:bg-accent-purple/5 group cursor-pointer ${
            isDragActive ? 'border-accent-purple bg-accent-purple/10 scale-[1.02]' : 'border-white/10 hover:border-accent-purple/50'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-accent-purple group-hover:bg-accent-purple/10 transition-all mb-4">
            {isUploading ? <LucideLoader2 size={32} className="animate-spin text-accent-purple" /> : <LucideUpload size={32} />}
          </div>
          <p className="text-sm font-bold text-gray-300">
            {isUploading ? 'Uploading to cloud...' : isDragActive ? 'Drop it here!' : 'Drag & drop event image'}
          </p>
          <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-widest font-black">Max 5MB • JPG, PNG, WEBP</p>
        </div>
      ) : (
        <div className="glass-card p-8 border-white/10 bg-dark-800/30">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 text-gray-400">
              <LucideImage size={24} />
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">Paste Image URL</h4>
                <p className="text-[10px]">Use Unsplash or any direct image link</p>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="url"
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleUrlSubmit(e);
                  }
                }}
                placeholder="https://images.unsplash.com/photo-..."
                className="flex-1 bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent-purple transition-all"
              />
              <button
                type="button"
                onClick={handleUrlSubmit}
                className="bg-accent-purple hover:bg-accent-purple/90 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-lg shadow-purple-500/20 active:scale-95 transition-all"
              >
                Add Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
