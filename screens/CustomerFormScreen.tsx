import React, { useState, useEffect } from 'react';
import { Customer, FamilyMember, Vehicle } from '../types';
import { ChevronLeft, Save, PlusCircle, Trash2 } from '../components/icons';

interface CustomerFormScreenProps {
  initialCustomer?: Partial<Customer> | null;
  onSave: (customer: Customer) => void;
  onCancel: () => void;
}

const CustomerFormScreen: React.FC<CustomerFormScreenProps> = ({ initialCustomer, onSave, onCancel }) => {
  const [customer, setCustomer] = useState<Partial<Customer>>({});
  const [familyMembers, setFamilyMembers] = useState<Partial<FamilyMember>[]>([]);
  const [vehicles, setVehicles] = useState<Partial<Vehicle>[]>([]);

  useEffect(() => {
    setCustomer(initialCustomer || {});
    setFamilyMembers(initialCustomer?.familyMembers || []);
    setVehicles(initialCustomer?.policies?.motor?.vehicles || []);
  }, [initialCustomer]);

  const handleCustomerChange = (field: keyof Customer, value: any) => {
    setCustomer(prev => ({ ...prev, [field]: value }));
  };

  const handleFamilyChange = (index: number, field: keyof FamilyMember, value: any) => {
    const updated = [...familyMembers];
    updated[index] = { ...updated[index], [field]: value };
    setFamilyMembers(updated);
  };
  
  const addFamilyMember = () => setFamilyMembers([...familyMembers, { id: Date.now(), name: '', dob: '', relationship: '' }]);
  const removeFamilyMember = (index: number) => setFamilyMembers(familyMembers.filter((_, i) => i !== index));

  const handleVehicleChange = (index: number, field: keyof Vehicle, value: any) => {
    const updated = [...vehicles];
    updated[index] = { ...updated[index], [field]: value };
    setVehicles(updated);
  };

  const addVehicle = () => setVehicles([...vehicles, { id: `v_${Date.now()}`, mmv: '', expiryDate: '' }]);
  const removeVehicle = (index: number) => setVehicles(vehicles.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.contact) {
      alert("Customer Name and Contact are required.");
      return;
    }
    const finalCustomerData: Customer = {
        ...(customer as Customer),
        familyMembers: familyMembers as FamilyMember[],
        policies: {
            health: customer.policies?.health ?? { status: 'Opportunity' },
            life: customer.policies?.life ?? { status: 'Opportunity' },
            motor: {
                ...customer.policies?.motor,
                vehicles: vehicles as Vehicle[],
                status: vehicles.length > 0
                    ? (customer.policies?.motor?.status === 'Opportunity' ? 'Opportunity' : 'Active')
                    : 'OutOfScope',
            }
        }
    };
    onSave(finalCustomerData);
  };

  const FormRow: React.FC<{label: string, isRequired?: boolean, children: React.ReactNode}> = ({label, isRequired, children}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label} {isRequired && <span className="text-red-500">*</span>}</label>
        {children}
    </div>
  );
  
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2012 + 1 }, (_, i) => currentYear - i);

  return (
    <div className="p-4 sm:p-6 lg:p-8 pb-24">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center">
            <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-200 mr-2"><ChevronLeft size={24} className="text-gray-600"/></button>
            <h1 className="text-2xl font-bold text-gray-800">{initialCustomer?.id ? 'Edit Customer' : 'Add New Customer'}</h1>
        </div>
        <button onClick={handleSubmit} className="hidden sm:flex items-center space-x-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition shadow-sm">
            <Save size={18} />
            <span>Save</span>
        </button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* --- Basic Info --- */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormRow label="Full Name" isRequired><input type="text" value={customer.name || ''} onChange={e => handleCustomerChange('name', e.target.value)} required className="input-style" /></FormRow>
            <FormRow label="PAN"><input type="text" value={customer.pan || ''} onChange={e => handleCustomerChange('pan', e.target.value)} className="input-style" /></FormRow>
            <FormRow label="Date of Birth"><input type="date" value={customer.dob || ''} onChange={e => handleCustomerChange('dob', e.target.value)} className="input-style" /></FormRow>
            <FormRow label="Occupation"><input type="text" value={customer.occupation || ''} onChange={e => handleCustomerChange('occupation', e.target.value)} className="input-style" /></FormRow>
            <FormRow label="Lead Source"><input type="text" value={customer.leadSource || ''} onChange={e => handleCustomerChange('leadSource', e.target.value)} className="input-style" /></FormRow>
          </div>
        </div>
        
        {/* --- Contact Info --- */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Contact Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormRow label="Contact Number" isRequired><input type="tel" value={customer.contact || ''} onChange={e => handleCustomerChange('contact', e.target.value)} required className="input-style" /></FormRow>
              <FormRow label="Alternate Number"><input type="tel" value={customer.alternateContact || ''} onChange={e => handleCustomerChange('alternateContact', e.target.value)} className="input-style" /></FormRow>
              <FormRow label="Email Address"><input type="email" value={customer.email || ''} onChange={e => handleCustomerChange('email', e.target.value)} className="input-style" /></FormRow>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <FormRow label="City"><input type="text" value={customer.city || ''} onChange={e => handleCustomerChange('city', e.target.value)} className="input-style" /></FormRow>
              <FormRow label="Area"><input type="text" value={customer.area || ''} onChange={e => handleCustomerChange('area', e.target.value)} className="input-style" /></FormRow>
          </div>
          <div className="mt-4">
            <FormRow label="Full Address"><textarea value={customer.fullAddress || ''} onChange={e => handleCustomerChange('fullAddress', e.target.value)} className="input-style" rows={3}></textarea></FormRow>
          </div>
        </div>
        
        {/* --- Family Members --- */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800">Family Members</h2>
              <button type="button" onClick={addFamilyMember} className="flex items-center space-x-2 text-indigo-600 font-semibold text-sm"><PlusCircle size={18}/><span>Add Member</span></button>
          </div>
          <div className="space-y-4">
            {familyMembers.map((member, index) => (
              <div key={index} className="grid grid-cols-3 md:grid-cols-4 gap-2 items-center p-2 bg-gray-50 rounded-md">
                <input type="text" placeholder="Name" value={member.name || ''} onChange={e => handleFamilyChange(index, 'name', e.target.value)} className="input-style col-span-2 md:col-span-1" />
                <input type="date" value={member.dob || ''} onChange={e => handleFamilyChange(index, 'dob', e.target.value)} className="input-style" />
                <input type="text" placeholder="Relationship" value={member.relationship || ''} onChange={e => handleFamilyChange(index, 'relationship', e.target.value)} className="input-style" />
                <button type="button" onClick={() => removeFamilyMember(index)} className="text-red-500 hover:text-red-700 justify-self-end"><Trash2 size={18}/></button>
              </div>
            ))}
             {familyMembers.length === 0 && <p className="text-sm text-gray-500 text-center py-2">No family members added.</p>}
          </div>
        </div>
        
        {/* --- Vehicles --- */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800">Vehicles</h2>
              <button type="button" onClick={addVehicle} className="flex items-center space-x-2 text-indigo-600 font-semibold text-sm"><PlusCircle size={18}/><span>Add Vehicle</span></button>
          </div>
           <div className="space-y-4">
            {vehicles.map((vehicle, index) => (
               <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center p-3 bg-gray-50 rounded-lg border relative">
                <div className="sm:col-span-2">
                    <label className="text-xs text-gray-500">Make, Model, Variant</label>
                    <input type="text" placeholder="e.g., Honda City VX" value={vehicle.mmv || ''} onChange={e => handleVehicleChange(index, 'mmv', e.target.value)} className="input-style" />
                </div>
                <div>
                    <label className="text-xs text-gray-500">Registration No.</label>
                    <input type="text" placeholder="e.g., MH01AB1234" value={vehicle.regNo || ''} onChange={e => handleVehicleChange(index, 'regNo', e.target.value)} className="input-style" />
                </div>
                <div>
                    <label className="text-xs text-gray-500">Mfg. Year</label>
                    <select
                        value={vehicle.yearOfManufacturing || ''}
                        onChange={e => handleVehicleChange(index, 'yearOfManufacturing', e.target.value ? parseInt(e.target.value) : undefined)}
                        className="input-style"
                    >
                        <option value="">Select Year</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label className="text-xs text-gray-500">Insurance Expiry Date</label>
                    <input type="date" value={vehicle.expiryDate || ''} onChange={e => handleVehicleChange(index, 'expiryDate', e.target.value)} className="input-style" />
                </div>
                <button type="button" onClick={() => removeVehicle(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1"><Trash2 size={18}/></button>
            </div>
            ))}
             {vehicles.length === 0 && <p className="text-sm text-gray-500 text-center py-2">No vehicles added.</p>}
          </div>
        </div>
      </form>

      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-200 shadow-lg sm:hidden">
         <button onClick={handleSubmit} className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition">
            <Save size={18} />
            <span>Save Customer</span>
        </button>
      </div>

       <style>{`
            .input-style {
                width: 100%;
                padding: 8px 12px;
                border: 1px solid #D1D5DB;
                border-radius: 0.375rem;
                background-color: white;
                box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
            }
            .input-style:focus {
                outline: none;
                border-color: #4F46E5;
                box-shadow: 0 0 0 2px #C7D2FE;
            }
       `}</style>
    </div>
  );
};

export default CustomerFormScreen;