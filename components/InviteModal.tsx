
import React, { useState } from 'react';
import { Agent } from '../types';
import { X, MessageSquare } from './icons';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent: Agent;
}

export const InviteModal: React.FC<InviteModalProps> = ({ isOpen, onClose, agent }) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  if (!isOpen) return null;

  const handleSendVCard = () => {
    if (!customerPhone) {
        alert("Please enter a phone number.");
        return;
    }
    const message = `
Hello ${customerName || 'there'},

I hope you are doing well! 🌸

As your trusted insurance advisor, I am here to provide you with complete protection solutions for you and your family. I deal in all types of insurance products to secure your health, wealth, and future:

✅ Health Insurance – Covers hospital bills & medical emergencies. Protects your family’s health and reduces financial stress.
✅ Life Term Insurance – Ensures your loved ones are financially secure, even in your absence.
✅ Investment Plans – Helps you build wealth with guaranteed returns while protecting your financial goals.
✅ Motor Insurance – Safeguards your vehicles against accidents, damage, and third-party liabilities.

👉 Having the right insurance at the right time means peace of mind, financial stability, and protection for your family’s future.

I will be happy to guide you with the best plans suited to your needs and budget.
Let’s connect for a quick discussion – your protection is my priority! 💼✨

Best Regards,
${agent.name}
${agent.title}
📞 Contact: ${agent.phone}
📧 Email: ${agent.email}
    `;
    const encodedMessage = encodeURIComponent(message);
    const phone = customerPhone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm transform transition-all p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Invite Customer</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <p className="text-gray-500 mb-6">Enter customer details to send them your digital visiting card via WhatsApp.</p>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Customer Name</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g., Anjali Mehta"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Customer WhatsApp Number</label>
            <input
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="e.g., +919876543210"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="mt-8">
            <button onClick={handleSendVCard} className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-green-600 transition duration-300 shadow-lg shadow-green-500/30">
                <MessageSquare size={20} />
                <span>Send V-Card</span>
            </button>
        </div>
      </div>
    </div>
  );
};
