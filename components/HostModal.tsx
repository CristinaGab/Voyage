import React, { useState } from 'react';
import { X, Upload, MapPin, Home, DollarSign, Image as ImageIcon, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { Category, Property } from '../types';

interface HostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (property: Property) => void;
}

export const HostModal: React.FC<HostModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    category: CATEGORIES[0].name,
    price: '',
    description: '',
    amenities: '',
    imageUrl: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formData.price) || 0;
    
    // Create new property object
    const newProperty: Property = {
      id: `host-${Date.now()}`,
      title: formData.title || 'Untitled Property',
      location: formData.location || 'Unknown Location',
      distance: 'New Listing',
      dates: 'Available now',
      price: priceNum,
      rating: 5.0, // New listings start high
      images: [
        formData.imageUrl || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
      ],
      category: formData.category,
      amenities: formData.amenities.split(',').map(s => s.trim()).filter(Boolean),
      description: formData.description,
      isGuestFavorite: false
    };

    onSubmit(newProperty);
    onClose();
    // Reset form slightly delayed
    setTimeout(() => {
        setStep(1);
        setFormData({
            title: '',
            location: '',
            category: CATEGORIES[0].name,
            price: '',
            description: '',
            amenities: '',
            imageUrl: ''
        });
    }, 500);
  };

  const price = parseFloat(formData.price) || 0;
  const commission = price * 0.10;
  const earnings = price - commission;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 sticky top-0 bg-white z-20">
          <h2 className="text-2xl font-semibold text-gray-900">Voyageur your home</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex-1">
            <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Section 1: Basic Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-medium flex items-center gap-2 text-gray-900">
                        <Home className="w-5 h-5 text-emerald-600" />
                        Property Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Property Title</label>
                            <input 
                                required
                                name="title"
                                placeholder="e.g. Cozy Cottage"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Location</label>
                            <input 
                                required
                                name="location"
                                placeholder="City, Country"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">Category</label>
                            <select 
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 bg-white text-gray-900 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                            >
                                {CATEGORIES.map(cat => (
                                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                             <label className="text-sm font-medium text-gray-700">Image URL</label>
                             <div className="relative">
                                <input 
                                    name="imageUrl"
                                    placeholder="https://..."
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    className="w-full pl-10 px-4 py-2 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                />
                                <ImageIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                             </div>
                        </div>
                    </div>
                </div>

                {/* Section 2: Description */}
                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Description</label>
                        <textarea 
                            name="description"
                            rows={3}
                            placeholder="Tell guests what makes your place special..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Amenities (comma separated)</label>
                        <input 
                            name="amenities"
                            placeholder="WiFi, Pool, Kitchen..."
                            value={formData.amenities}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                        />
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Section 3: Monetization */}
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <h3 className="text-lg font-medium flex items-center gap-2 mb-4 text-gray-900">
                        <DollarSign className="w-5 h-5 text-emerald-600" />
                        Monetize your space
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <div className="space-y-4">
                             <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Price per night (€)</label>
                                <div className="relative">
                                    <input 
                                        required
                                        type="number"
                                        min="1"
                                        name="price"
                                        placeholder="0"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className="w-full pl-8 px-4 py-3 text-lg font-semibold border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                                    />
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">€</span>
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                You control your price. We charge a simple 10% commission to cover support, marketing, and payment processing.
                            </p>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-3">
                            <div className="flex justify-between items-center text-sm text-gray-600">
                                <span>Base Price</span>
                                <span>€{price.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-rose-500">
                                <span>Voyageur Commission (10%)</span>
                                <span>-€{commission.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                                <span className="font-semibold text-gray-900">Your estimated earnings</span>
                                <span className="font-bold text-xl text-emerald-600">€{earnings.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                    <button 
                        type="button" 
                        onClick={onClose}
                        className="px-6 py-3 font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-emerald-600/20 transition hover:scale-[1.02] flex items-center gap-2"
                    >
                        <Sparkles className="w-4 h-4" />
                        List your property
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};