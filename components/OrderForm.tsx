import React, { useState } from 'react';
import { CheckCircle, Truck, Phone, Plus, X } from 'lucide-react';
import { OrderFormData, QuantityOption } from '../types';

interface OrderFormProps {
  id: string;
}

const OrderForm: React.FC<OrderFormProps> = ({ id }) => {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phoneNumber: '',
    address: '',
    quantity: QuantityOption.ONE
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (q: number) => {
    setFormData(prev => ({ ...prev, quantity: q }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    // Reset form after closing modal
    setFormData({ fullName: '', phoneNumber: '', address: '', quantity: QuantityOption.ONE });
  };

  const basePrice = 12500;

  const packs = [
    { val: 1, label: "Starter Pack", sub: "1 Bottle", price: basePrice, img: "https://images.unsplash.com/photo-1550529524-ec5d778d9b89?q=80&w=200&auto=format&fit=crop" },
    { val: 2, label: "Value Pack", sub: "2 Bottles", price: basePrice * 2 - 1000, save: "Save ₦1,000", img: "https://images.unsplash.com/photo-1550529524-ec5d778d9b89?q=80&w=200&auto=format&fit=crop" },
    { val: 3, label: "Family Pack", sub: "3 Bottles", price: basePrice * 3 - 2500, save: "Best Value", img: "https://images.unsplash.com/photo-1550529524-ec5d778d9b89?q=80&w=200&auto=format&fit=crop" }
  ];

  return (
    <div id={id} className="py-20 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4">Select Your Package</h2>
          <p className="text-gray-500">Free delivery & Pay on Delivery available.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left: Product Selection Cards */}
          <div className="space-y-6">
            {packs.map((pack) => (
              <div 
                key={pack.val}
                onClick={() => handleQuantityChange(pack.val)}
                className={`group relative flex items-center gap-6 p-4 rounded-[2rem] bg-white border-2 cursor-pointer transition-all duration-300 ${formData.quantity === pack.val ? 'border-purple-600 shadow-2xl shadow-purple-100 scale-[1.02]' : 'border-transparent shadow-lg hover:border-purple-200'}`}
              >
                {/* Image Container */}
                <div className="w-24 h-32 shrink-0 bg-gray-100 rounded-2xl overflow-hidden relative">
                  <img src={pack.img} alt="Product" className="w-full h-full object-cover" />
                  {pack.save && (
                    <div className="absolute top-0 left-0 w-full bg-red-500 text-white text-[10px] font-bold text-center py-1">
                      {pack.save}
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{pack.label}</h3>
                  <p className="text-gray-400 text-sm mb-2">{pack.sub}</p>
                  <div className="text-2xl font-extrabold text-purple-600">₦{pack.price.toLocaleString()}</div>
                </div>

                {/* Selection Indicator */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${formData.quantity === pack.val ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-purple-100 group-hover:text-purple-600'}`}>
                  {formData.quantity === pack.val ? <CheckCircle className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Checkout Form */}
          <div className="bg-white p-8 lg:p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 sticky top-24">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Delivery Details</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <input 
                  required
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition font-medium"
                  placeholder="e.g., Chioma Adebayo"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition font-medium"
                  placeholder="e.g., 0801 234 5678"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Address</label>
                <textarea 
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition font-medium resize-none"
                  rows={3}
                  placeholder="Full delivery address"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xl font-bold py-5 rounded-2xl shadow-xl shadow-purple-200 transform transition active:scale-95 mt-4 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Place Order (₦${packs.find(p => p.val === formData.quantity)?.price.toLocaleString()})`
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <Truck className="w-4 h-4" />
                <span>Pay on Delivery • Nationwide</span>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal Popup */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 max-w-md w-full text-center shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={closeSuccessModal}
              className="absolute top-6 right-6 p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
            </button>
            
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h3>
            
            <p className="text-gray-500 mb-8 leading-relaxed">
              Thank you <span className="font-bold text-gray-900">{formData.fullName}</span>! Your order has been successfully placed. We will contact you shortly at <span className="font-bold text-gray-900">{formData.phoneNumber}</span> to confirm your delivery details.
            </p>
            
            <button 
              onClick={closeSuccessModal}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl shadow-xl shadow-purple-200 transition transform active:scale-95"
            >
              Awesome, Thanks!
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default OrderForm;