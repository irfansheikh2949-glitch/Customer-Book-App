import React from 'react';
import { Customer, PolicyDetails } from '../types';
// FIX: Import missing icons IdCard and MapPin
import { ChevronLeft, Heart, ShieldCheck, CarFront, Calendar, Link, Mail, Phone, Cake, GitBranch, Car, MessageSquare, Users2, PlusCircle, History, Edit, IdCard, MapPin } from '../components/icons';

interface CustomerProfileScreenProps {
  customer: Customer;
  onNavigateBack: () => void;
  onEdit: (customer: Customer) => void;
}

const formatCurrency = (value: number | undefined) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits:0 }).format(value || 0);

const ProductCard: React.FC<{ type: 'health' | 'life' | 'motor', data: PolicyDetails }> = ({ type, data }) => {
    const icons = { health: <Heart className="text-red-500"/>, life: <ShieldCheck className="text-green-500"/>, motor: <CarFront className="text-yellow-500"/> };
    const titles = { health: "Health Insurance", life: "Life Insurance", motor: "Motor Insurance" };
    const ScopeIndicator: React.FC<{ status: PolicyDetails['status'], isDeclined?: boolean }> = ({ status, isDeclined }) => { 
        if(isDeclined) return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">Declined</span>; 
        const styles: {[key: string]: string} = { Active: 'bg-green-100 text-green-800', Opportunity: 'bg-blue-100 text-blue-800', OutOfScope: 'bg-gray-100 text-gray-600' }; 
        const text: {[key: string]: string} = { Active: 'Active', Opportunity: 'Opportunity', OutOfScope: 'No Scope' }; 
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{text[status]}</span>; 
    };

    return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex flex-col">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">{icons[type]}<h3 className="text-lg font-bold text-gray-800">{titles[type]}</h3></div>
            <ScopeIndicator status={data.status} isDeclined={data.isDeclined}/>
        </div>
        <div className="flex-grow space-y-4">
            {data.status === 'Active' && (
                type === 'motor' ? (data.vehicles || []).map(v => (<div key={v.id} className="text-sm border-t pt-3 space-y-1"><p><strong>Vehicle:</strong> {v.mmv} {v.yearOfManufacturing ? `(Mfg. ${v.yearOfManufacturing})` : ''}</p><p><strong>Reg No:</strong> {v.regNo || 'N/A'}</p><p><strong>IDV:</strong> {formatCurrency(v.idv)}</p><p><strong>Premium:</strong> {formatCurrency(v.premium)}</p><p><strong>Insurer:</strong> {v.insurer}</p><p className="font-semibold text-red-600 mt-1">Expiry: {v.expiryDate}</p></div>)) :
                type === 'life' ? (data.policies || []).map(p => (<div key={p.id} className="text-sm border-t pt-3 space-y-1"><p><strong>Insured:</strong> {p.insuredName}</p><p><strong>Plan:</strong> {p.plan} ({p.planType})</p><p><strong>Sum Insured:</strong> {formatCurrency(p.sumInsured)}</p><p><strong>Insurer:</strong> {p.insurer}</p><p className="font-semibold text-red-600 mt-1">Renewal: {p.renewalDate}</p></div>)) :
                (data.policies || []).map(p => (<div key={p.id} className="text-sm border-t pt-3 space-y-1"><p><strong>Plan:</strong> {p.plan}</p><p><strong>Sum Insured:</strong> {formatCurrency(p.sumInsured)}</p><p><strong>Premium:</strong> {formatCurrency(p.premium)}</p><p><strong>Insurer:</strong> {p.insurer}</p><p className="font-semibold text-red-600 mt-1">Renewal: {p.renewalDate}</p></div>))
            )}
            {data.status === 'Opportunity' && !data.isDeclined && (<><div className="bg-blue-50 border border-blue-200 p-4 rounded-md"><p className="font-semibold text-blue-800 mb-2">{data.reason}</p><div className="grid grid-cols-2 gap-4"><div><p className="text-xs text-blue-700">Suggested SI</p><p className="font-bold text-lg text-blue-900">{data.leadDetails && formatCurrency(data.leadDetails.suggestedSumInsured)}</p></div><div><p className="text-xs text-green-700">Potential Payout</p><p className="font-bold text-lg text-green-900">{formatCurrency(data.potentialPayout)}</p></div></div><p className="text-xs text-gray-500 mt-2">Suggested: {data.leadDetails && data.leadDetails.suggestedPlan} ({data.leadDetails && data.leadDetails.suggestedInsurer})</p></div>{data.followUpDate && <div className="text-sm font-semibold flex items-center text-yellow-800"><Calendar size={14} className="mr-2"/> Follow-up: {data.followUpDate}</div>}{data.cjLink && <a href={data.cjLink} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold flex items-center text-indigo-600 hover:underline"><Link size={14} className="mr-2"/> View Last Quote</a>}</>)}
            {data.isDeclined && (<div className="flex items-center space-x-2 text-gray-600 bg-gray-100 p-4 rounded-md h-full"><p><strong>Reason:</strong> {data.declineReason}</p></div>)}
            {data.status === 'OutOfScope' && (<div className="flex items-center space-x-2 text-gray-600 bg-gray-100 p-4 rounded-md h-full"><p><strong>Reason:</strong> {data.reason}</p></div>)}
        </div>
        {data.status === 'Opportunity' && !data.isDeclined && (<div className="flex space-x-2 mt-4 pt-4 border-t"><button className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-300 transition">Add Follow-up</button><button className="flex-1 bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition">Mark Declined</button></div>)}
    </div>
    );
};

const CustomerProfileScreen: React.FC<CustomerProfileScreenProps> = ({ customer, onNavigateBack, onEdit }) => {
    if (!customer) return null;
    const {name, contact, email, alternateContact, dob, occupation, leadSource, policies, activityLog, familyMembers, pan, fullAddress, city, area } = customer;
    const vehicleCount = policies.motor?.vehicles?.length || 0;
    
    return (
    <div className="p-4 sm:p-6 lg:p-8 pb-24">
        <header className="flex items-center justify-between mb-6">
            <div className="flex items-center">
                <button onClick={onNavigateBack} className="p-2 rounded-full hover:bg-gray-200 mr-2"><ChevronLeft size={24} className="text-gray-600"/></button>
                <h1 className="text-3xl font-bold text-gray-800">Customer Profile</h1>
            </div>
            <button onClick={() => onEdit(customer)} className="hidden sm:flex items-center space-x-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition shadow-sm">
                <Edit size={18} />
                <span>Edit</span>
            </button>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex justify-between items-start"><div><h2 className="text-2xl font-bold text-indigo-700">{name}</h2><p className="font-semibold text-gray-500">{occupation}</p></div><div className="flex items-center space-x-2"><a href={`tel:${contact}`} className="p-3 text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-sm"><Phone size={20}/></a><a href={`https://wa.me/${contact.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="p-3 text-white bg-green-500 hover:bg-green-600 rounded-full shadow-sm"><MessageSquare size={20}/></a></div></div>
                    <div className="space-y-4 text-gray-600 mt-6 pt-4 border-t">
                        <div className="flex items-start"><Mail size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">Email</div><div>{email || 'N/A'}</div></div></div>
                        <div className="flex items-start"><Phone size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">Alternate Contact</div><div>{alternateContact || 'N/A'}</div></div></div>
                        <div className="flex items-start"><Cake size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">DOB</div><div>{dob || 'N/A'}</div></div></div>
                         <div className="flex items-start"><IdCard size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">PAN</div><div>{pan || 'N/A'}</div></div></div>
                        <div className="flex items-start"><GitBranch size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">Lead Source</div><div>{leadSource || 'N/A'}</div></div></div>
                         <div className="flex items-start"><Car size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">Vehicles Owned</div><div>{vehicleCount || 0}</div></div></div>
                        <div className="flex items-start"><MapPin size={16} className="mr-3 mt-1 text-gray-400"/><div className="text-sm"><div className="font-semibold text-gray-800">Address</div><div>{fullAddress ? `${fullAddress}, ${area}, ${city}` : 'N/A'}</div></div></div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <div className="flex justify-between items-center mb-4"><h3 className="text-lg font-bold text-gray-800 flex items-center"><Users2 size={20} className="mr-2"/>Family Members</h3></div>
                    <div className="space-y-3">{familyMembers && familyMembers.length > 0 ? familyMembers.map(m => (<div key={m.id} className="flex justify-between items-center text-sm"><p className="font-semibold text-gray-700">{m.name} <span className="text-xs text-gray-500 font-normal">({m.relationship})</span></p><p className="text-gray-500">{m.dob}</p></div>)) : <p className="text-sm text-gray-500">No family members added.</p>}</div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center"><History size={20} className="mr-2"/>Activity Log</h3>
                    <div className="space-y-4 max-h-60 overflow-y-auto pr-2">{activityLog && activityLog.length > 0 ? activityLog.map(log => (<div key={log.id} className="text-sm relative pl-6 before:absolute before:left-2 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full before:border-2 before:border-white"><p className="font-semibold text-gray-700">{log.activity} - <span className="text-indigo-600">{log.product}</span></p><p className="text-gray-500">{log.remarks}</p><p className="text-xs text-gray-400">{log.date}</p></div>)) : <p className="text-sm text-gray-500">No activities logged yet.</p>}</div>
                </div>
            </div>
            <div className="lg:col-span-2 space-y-8">
                {policies.health && <ProductCard type="health" data={policies.health} />}
                {policies.life && <ProductCard type="life" data={policies.life} />}
                {policies.motor && <ProductCard type="motor" data={policies.motor} />}
            </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-200 shadow-lg sm:hidden">
            <button onClick={() => onEdit(customer)} className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition">
                <Edit size={18} />
                <span>Edit Customer</span>
            </button>
        </div>
    </div>
    );
};

export default CustomerProfileScreen;