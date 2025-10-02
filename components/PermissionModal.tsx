import React from 'react';
import { ShieldQuestion } from './icons';

interface PermissionModalProps {
  isOpen: boolean;
  onAllow: () => void;
  onDeny: () => void;
}

export const PermissionModal: React.FC<PermissionModalProps> = ({ isOpen, onAllow, onDeny }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
        <ShieldQuestion className="mx-auto h-12 w-12 text-indigo-500" />
        <h2 className="text-xl font-bold text-gray-800 mt-4">Permission Request</h2>
        <p className="text-gray-600 my-2">"Customer 360" would like to access your contacts.</p>
        <p className="text-xs text-gray-400 mb-6">This allows you to import customers and send invitations.</p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onDeny}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            Deny
          </button>
          <button
            onClick={onAllow}
            className="flex-1 py-2 px-4 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition"
          >
            Allow
          </button>
        </div>
      </div>
    </div>
  );
};
