import React, { useEffect, useRef, useState } from 'react';
import { Agent } from '../types';
// FIX: Add 'Check' to imports to resolve 'Cannot find name' error.
import { X, Heart, Car, Home, TrendingUp, Phone, Mail, Globe, Download, Share2, Check } from './icons';

declare const html2canvas: any;

interface DigitalVCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent: Agent;
}

const services = [
    { icon: Heart, text: "Health & Life Insurance" },
    { icon: Car, text: "Motor & Travel Coverage" },
    { icon: Home, text: "Home & Business Protection" },
    { icon: TrendingUp, text: "Retirement & Investment" },
];

const insurers = [
    "hdfclife.com",
    "icicilombard.com",
    "bajajallianz.com",
    "starhealth.in",
    "tataaig.com",
];

export const DigitalVCardModal: React.FC<DigitalVCardModalProps> = ({ isOpen, onClose, agent }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (agent) {
      const vcfData = `BEGIN:VCARD\nVERSION:3.0\nFN:${agent.name}\nORG:Insurance Advisor\nTITLE:${agent.title}\nTEL;TYPE=WORK,VOICE:${agent.phone}\nEMAIL:${agent.email}\nEND:VCARD`;
      const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(vcfData)}`;
      setQrCodeUrl(qrApiUrl);
    }
  }, [agent]);

  if (!isOpen) return null;

  const handleSaveVCard = () => {
    const vcfData = `BEGIN:VCARD\nVERSION:3.0\nFN:${agent.name}\nORG:Insurance Advisor\nTITLE:${agent.title}\nTEL;TYPE=WORK,VOICE:${agent.phone}\nEMAIL:${agent.email}\nEND:VCARD`;
    const blob = new Blob([vcfData], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${agent.name.replace(/\s/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareText = `Hello! Here are my contact details. As your trusted insurance advisor, I can help with Health, Life, Motor, and Investment plans. Let's connect!\n\n${agent.name}\n${agent.title}\n${agent.phone}\n${agent.email}`;
    
    if (!cardRef.current || !navigator.share) {
      // Fallback for browsers without share API
      navigator.clipboard.writeText(shareText).then(() => {
          alert('Contact details copied to clipboard!');
      }).catch(err => {
          console.error('Failed to copy text: ', err);
          alert('Failed to copy contact details.');
      });
      return;
    }

    try {
        const canvas = await html2canvas(cardRef.current, {
            useCORS: true,
            backgroundColor: '#f1f5f9', // Same as bg-gray-100
        });
        
        canvas.toBlob(async (blob) => {
            if (!blob) {
                console.error("Failed to create blob from canvas");
                // Fallback to text only if blob creation fails
                await navigator.share({ title: `${agent.name}'s Digital V-Card`, text: shareText });
                return;
            }

            const file = new File([blob], `${agent.name.replace(/\s/g, '_')}_VCard.jpg`, { type: 'image/jpeg' });
            
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                // Share with image if supported
                await navigator.share({
                    files: [file],
                    title: `${agent.name}'s Digital V--Card`,
                    text: shareText,
                });
            } else {
                // Fallback to text only if file sharing is not supported
                await navigator.share({
                    title: `${agent.name}'s Digital V-Card`,
                    text: shareText,
                });
            }
        }, 'image/jpeg', 0.95);
    } catch (error) {
        console.error("Error generating or sharing card image:", error);
        // Fallback to text only on any error
        await navigator.share({ title: `${agent.name}'s Digital V-Card`, text: shareText });
    }
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <div ref={cardRef} className="bg-gray-100 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 p-6 relative">
            <div className="absolute top-0 left-0 right-0 h-24 bg-slate-800"></div>
            <div className="relative flex items-center space-x-4 z-10">
              <img src={agent.photoUrl} alt={agent.name} className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-lg" />
              <div>
                <h1 className="text-2xl font-bold text-white">{agent.name}</h1>
                <p className="text-sm text-slate-300">{agent.title}</p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-white" style={{ borderRadius: '40px 40px 0 0' }}></div>
          </div>

          {/* Body */}
          <div className="bg-white p-6 -mt-10 relative z-10">
            <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-slate-800">Your Trusted Partner for</h2>
                <h2 className="text-lg font-semibold text-slate-800 -mt-1">Comprehensive Coverage</h2>
            </div>

            <div className="mb-6">
                <div className="flex items-center mb-3">
                    <div className="bg-green-100 p-1 rounded-full mr-2"><Check size={16} className="text-green-600"/></div>
                    <h3 className="font-semibold text-slate-700">Expert Guidance Across All Plans:</h3>
                </div>
                <ul className="space-y-2 ml-4">
                    {services.map(service => {
                        const Icon = service.icon;
                        return (
                            <li key={service.text} className="flex items-center text-slate-600">
                                <Icon size={18} className="text-slate-500 mr-3"/>
                                <span>{service.text}</span>
                            </li>
                        )
                    })}
                </ul>
            </div>
            
            <hr className="my-6"/>

            <div className="text-center mb-6">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Representing India's Leading Insurers</h3>
                <div className="flex justify-center items-center space-x-3 mt-3 grayscale opacity-70">
                    {insurers.map(domain => (
                        <img key={domain} src={`https://logo.clearbit.com/${domain}`} alt={domain} className="h-5"/>
                    ))}
                </div>
            </div>
            
            <div className="space-y-3 text-slate-700 mb-6">
                <div className="flex items-center">
                    <Phone size={18} className="text-slate-500 mr-4"/>
                    <span>{agent.phone} (Call/WhatsApp)</span>
                </div>
                <div className="flex items-center">
                    <Mail size={18} className="text-slate-500 mr-4"/>
                    <span>{agent.email}</span>
                </div>
                <div className="flex items-center">
                    <Globe size={18} className="text-slate-500 mr-4"/>
                    <span>www.insuretrust.in</span>
                </div>
            </div>

            <div className="flex items-center justify-between space-x-4">
                {qrCodeUrl && <img src={qrCodeUrl} alt="Contact QR Code" className="w-24 h-24 rounded-lg" />}
                <button 
                    onClick={handleSaveVCard} 
                    className="flex-1 bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg flex flex-col items-center justify-center space-y-1 hover:bg-slate-900 transition shadow-lg"
                >
                    <Download size={20} />
                    <span className="text-xs font-bold">SAVE CONTACT</span>
                    <span className="text-xs opacity-70">(vCard)</span>
                </button>
            </div>
          </div>
        </div>
        <div className="absolute top-2 right-2 flex items-center space-x-2">
            <button onClick={handleShare} className="text-white bg-black/30 rounded-full p-2 hover:bg-black/50 transition">
                <Share2 size={20} />
            </button>
            <button onClick={onClose} className="text-white bg-black/30 rounded-full p-2 hover:bg-black/50 transition">
                <X size={24} />
            </button>
        </div>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
      `}</style>
    </div>
  );
};