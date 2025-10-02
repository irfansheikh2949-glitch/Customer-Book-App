import React from 'react';
import { Agent } from '../types';
import { X, UserPlus, MessageSquare } from './icons';

interface ImportContactsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (contact: { name: string, phone: string }) => void;
  agent: Agent;
  mode: 'import' | 'invite';
}

const mockContacts = [
    { name: 'Aarav Patel', phone: '+919876511111' },
    { name: 'Diya Singh', phone: '+919876522222' },
    { name: 'Karan Malhotra', phone: '+919876533333' },
    { name: 'Sneha Reddy', phone: '+919876544444' },
    { name: 'Vikram Rathod', phone: '+919876555555' },
];

export const ImportContactsModal: React.FC<ImportContactsModalProps> = ({ isOpen, onClose, onImport, agent, mode }) => {
  if (!isOpen) return null;

  const handleImport = (contact: { name: string, phone: string }) => {
    onImport(contact);
    onClose();
  };
  
  const handleSendInvite = (contact: { name: string, phone: string }) => {
     const message = `
Hello ${contact.name || 'there'},

I hope you are doing well! 🌸

As your trusted insurance advisor, I am here to provide you with complete protection solutions for you and your family. I deal in all types of insurance products to secure your health, wealth, and future:

✅ Health Insurance – Covers hospital bills & medical emergencies.
✅ Life Term Insurance – Ensures your loved ones are financially secure.
✅ Investment Plans – Helps you build wealth with guaranteed returns.
✅ Motor Insurance – Safeguards your vehicles against accidents and damage.

I will be happy to guide you with the best plans suited to your needs. Let’s connect for a quick discussion – your protection is my priority! 💼✨

Best Regards,
${agent.name}
${agent.title}
📞 Contact: ${agent.phone}
📧 Email: ${agent.email}
    `;
    const encodedMessage = encodeURIComponent(message);
    const phone = contact.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };

  const title = mode === 'import' ? 'Import from Contacts' : 'Invite from Contacts';
  const description = mode === 'import' 
    ? 'Select a contact to create a new customer profile in your CRM. (This is a simulation)'
    : 'Select a contact to send them an invitation via WhatsApp. (This is a simulation)';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <p className="text-gray-500 mb-6 text-sm">{description}</p>
        <div className="space-y-3 max-h-72 overflow-y-auto">
            {mockContacts.map((contact, index) => (
                <div key={index} className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50">
                    <div>
                        <p className="font-semibold text-gray-800">{contact.name}</p>
                        <p className="text-sm text-gray-500">{contact.phone}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                         {mode === 'invite' && (
                            <button 
                                onClick={() => handleSendInvite(contact)}
                                className="bg-green-100 text-green-700 font-semibold py-1 px-3 rounded-lg flex items-center space-x-2 hover:bg-green-200 transition text-sm">
                                <MessageSquare size={16}/>
                                <span>Invite</span>
                            </button>
                        )}
                        {mode === 'import' && (
                            <button 
                                onClick={() => handleImport(contact)}
                                className="bg-indigo-100 text-indigo-700 font-semibold py-1 px-3 rounded-lg flex items-center space-x-2 hover:bg-indigo-200 transition text-sm">
                                <UserPlus size={16}/>
                                <span>Import</span>
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};