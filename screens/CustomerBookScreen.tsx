import React, { useState, useMemo, useEffect } from 'react';
import { Customer, Agent, PolicyDetails } from '../types';
import { useAuth } from '../hooks/useAuth';
import { DigitalVCardModal } from '../components/DigitalVCardModal';
import { ImportContactsModal } from '../components/ImportContactsModal';
import { PermissionModal } from '../components/PermissionModal';
import { Search, Heart, Shield, Car, Phone, MessageSquare, IdCard, Upload, LogOut, Target, Bell, Calendar, Users, Plus, Send } from '../components/icons';

const formatCurrency = (value: number | undefined) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value || 0);

const PolicyStatusIndicator: React.FC<{type: 'health' | 'life' | 'motor', policy: PolicyDetails}> = ({ type, policy }) => {
    const icons = { health: Heart, life: Shield, motor: Car };
    const Icon = icons[type];

    if (policy.status === 'Opportunity' && !policy.isDeclined && policy.potentialPayout) {
        return (
            <div className="flex items-center space-x-1 text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                <Icon size={12} />
                <span>{formatCurrency(policy.potentialPayout)}</span>
            </div>
        );
    }

    if (policy.status === 'Active') {
        return (
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-green-100 text-green-700" title="Active Policy">
                <Icon size={14} />
            </div>
        );
    }
    
    // Declined or OutOfScope
    return (
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-gray-400" title={policy.status}>
            <Icon size={14} />
        </div>
    );
};

const BottomNavBar: React.FC<{activeFilter: string, onFilterChange: (filter: string) => void, counts: any}> = ({ activeFilter, onFilterChange, counts }) => {
    const filters = [
        { key: 'opportunities', label: 'Opportunities', icon: Target, count: counts.opportunities },
        { key: 'renewals', label: 'Renewals', icon: Bell, count: counts.renewals },
        { key: 'followups', label: 'Follow-ups', icon: Calendar, count: counts.followups },
        { key: 'all', label: 'All', icon: Users, count: counts.all },
    ];
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
            <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
                {filters.map(filter => {
                    const isActive = activeFilter === filter.key;
                    const Icon = filter.icon;
                    return (
                        <button key={filter.key} onClick={() => onFilterChange(filter.key)} className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'}`}>
                           <div className="relative">
                                <Icon size={24} />
                                {filter.count > 0 && <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white">{filter.count}</span>}
                           </div>
                           <span className={`text-xs mt-1 font-medium ${isActive ? 'font-bold' : ''}`}>{filter.label}</span>
                        </button>
                    )
                })}
            </div>
        </div>
    );
}

interface CustomerBookScreenProps {
  customers: Customer[];
  agent: Agent;
  onUpdateAgent: (updatedAgent: Agent) => void;
  onSelectCustomer: (customer: Customer) => void;
  onNavigateToAdd: (customer?: Partial<Customer>) => void;
}

const CustomerBookScreen: React.FC<CustomerBookScreenProps> = ({ customers, agent, onUpdateAgent, onSelectCustomer, onNavigateToAdd }) => {
    const { user, logout } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [isVCardModalOpen, setVCardModalOpen] = useState(false);
    const [isContactModalOpen, setContactModalOpen] = useState(false);
    const [contactModalMode, setContactModalMode] = useState<'import' | 'invite'>('import');
    const [activeFilter, setActiveFilter] = useState('all');
    const [opportunityFilter, setOpportunityFilter] = useState<'health' | 'life' | 'motor' | null>(null);
    const [isPermissionModalOpen, setPermissionModalOpen] = useState(false);
    const [actionToPerform, setActionToPerform] = useState<'import' | 'invite' | null>(null);

    const getCustomerTotalPayout = (customer: Customer) => Object.values(customer.policies).reduce((sum, p) => sum + (p && !p.isDeclined && p.status === 'Opportunity' ? p.potentialPayout || 0 : 0), 0);
    
    const { filteredCustomers, counts, payoutScope } = useMemo(() => {
        const now = new Date('2025-09-22T11:11:00');
        const thirtyDaysFromNow = new Date(now); thirtyDaysFromNow.setDate(now.getDate() + 30);
        const sevenDaysFromNow = new Date(now); sevenDaysFromNow.setDate(now.getDate() + 7);
        
        const isRenewal = (c: Customer) => Object.values(c.policies).some(p => p && p.status === 'Active' && ( (p.renewalDate && new Date(p.renewalDate) >= now && new Date(p.renewalDate) <= thirtyDaysFromNow) || (p.vehicles && p.vehicles.some(v => v.expiryDate && new Date(v.expiryDate) >= now && new Date(v.expiryDate) <= thirtyDaysFromNow))));
        const isFollowup = (c: Customer) => Object.values(c.policies).some(p => p && p.followUpDate && new Date(p.followUpDate) >= now && new Date(p.followUpDate) <= sevenDaysFromNow);
        const isOpportunity = (c: Customer) => getCustomerTotalPayout(c) > 0;

        let baseFiltered = customers.filter(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) || (c.contact && c.contact.includes(searchTerm))
        );

        const internalCounts = {
            opportunities: baseFiltered.filter(isOpportunity).length,
            renewals: baseFiltered.filter(isRenewal).length,
            followups: baseFiltered.filter(isFollowup).length,
            all: baseFiltered.length,
        };

        let workingList = baseFiltered;
        if (activeFilter === 'renewals') workingList = baseFiltered.filter(isRenewal);
        else if (activeFilter === 'followups') workingList = baseFiltered.filter(isFollowup);
        else if (activeFilter === 'opportunities') {
            workingList = baseFiltered.filter(isOpportunity);
            
            if (opportunityFilter) {
                workingList = workingList.filter(c => 
                    c.policies[opportunityFilter]?.status === 'Opportunity' && !c.policies[opportunityFilter]?.isDeclined
                );
            }
            
            workingList.sort((a, b) => getCustomerTotalPayout(b) - getCustomerTotalPayout(a));
        }
        
        const opportunityCustomers = baseFiltered.filter(isOpportunity);
        const currentPayoutScope = opportunityCustomers.reduce((acc, c) => {
            const p = c.policies;
            if (p.health?.status === 'Opportunity' && !p.health.isDeclined) acc.health += p.health.potentialPayout || 0;
            if (p.life?.status === 'Opportunity' && !p.life.isDeclined) acc.life += p.life.potentialPayout || 0;
            if (p.motor?.status === 'Opportunity' && !p.motor.isDeclined) acc.motor += p.motor.potentialPayout || 0;
            return acc;
        }, { health: 0, life: 0, motor: 0 });

        return {
            filteredCustomers: workingList,
            counts: internalCounts,
            payoutScope: { ...currentPayoutScope, total: currentPayoutScope.health + currentPayoutScope.life + currentPayoutScope.motor }
        };
    }, [customers, searchTerm, activeFilter, opportunityFilter]);
    
    const handleImportContact = (contact: {name: string, phone: string}) => {
        onNavigateToAdd({ name: contact.name, contact: contact.phone });
    };

    const handlePermissionAllow = () => {
        setPermissionModalOpen(false);
        if (actionToPerform) {
            setContactModalMode(actionToPerform);
            setContactModalOpen(true);
        }
    };
    
    const handlePermissionDeny = () => {
        setPermissionModalOpen(false);
        setActionToPerform(null);
    };

    const handleTriggerContactAction = (mode: 'import' | 'invite') => {
        setActionToPerform(mode);
        setPermissionModalOpen(true);
    };

    const handleOpportunityFilterClick = (product: 'health' | 'life' | 'motor') => {
        if (activeFilter !== 'opportunities') {
            setActiveFilter('opportunities');
        }
        setOpportunityFilter(prev => (prev === product ? null : product));
    };

    // Reset sub-filter when main filter changes
    useEffect(() => {
        setOpportunityFilter(null);
    }, [activeFilter]);

    return (
    <>
        {/* FIX: Removed unsupported 'onUpdate' prop from DigitalVCardModal. */}
        <DigitalVCardModal isOpen={isVCardModalOpen} onClose={() => setVCardModalOpen(false)} agent={agent} />
        <PermissionModal isOpen={isPermissionModalOpen} onAllow={handlePermissionAllow} onDeny={handlePermissionDeny} />
        <ImportContactsModal 
            isOpen={isContactModalOpen} 
            onClose={() => setContactModalOpen(false)} 
            onImport={handleImportContact} 
            agent={agent} 
            mode={contactModalMode}
        />
        
        <div className="p-4 sm:p-6 lg:p-8 pb-24">
            <header className="mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-xl shadow-lg -mx-4 -mt-4 sm:-mx-6 lg:-mt-8 sm:-mt-6 lg:-mt-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Welcome, {user?.name.split(' ')[0]}!</h1>
                    </div>
                     <div className="flex items-center space-x-2">
                        <button onClick={() => onNavigateToAdd()} title="Add Customer" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"><Plus size={20}/></button>
                        <button onClick={() => handleTriggerContactAction('invite')} title="Invite Customer" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"><Send size={20}/></button>
                        <button onClick={() => handleTriggerContactAction('import')} title="Import Contacts" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"><Upload size={20}/></button>
                        <button onClick={() => setVCardModalOpen(true)} title="My V-Card" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"><IdCard size={20}/></button>
                        <button onClick={logout} title="Logout" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"><LogOut size={20}/></button>
                    </div>
                </div>
            </header>

            <div className="bg-white rounded-xl shadow-lg p-4">
                 <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20}/>
                    <input type="text" placeholder="Search by name or contact..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"/>
                </div>

                <div className="mb-4 p-4 bg-slate-800 text-white rounded-lg shadow-lg bg-gradient-to-br from-slate-800 to-slate-900">
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Total Opportunity</p>
                        <p className="text-2xl font-bold tracking-tighter">{formatCurrency(payoutScope.total)}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center border-t border-slate-600 pt-2">
                        {(['health', 'life', 'motor'] as const).map(product => {
                            const Icon = { health: Heart, life: Shield, motor: Car }[product];
                            const color = { health: 'text-red-300', life: 'text-green-300', motor: 'text-yellow-300' }[product];
                            const isActive = activeFilter === 'opportunities' && opportunityFilter === product;
                            return (
                                <div 
                                    key={product}
                                    onClick={() => handleOpportunityFilterClick(product)}
                                    className={`p-2 rounded-md cursor-pointer transition-colors ${isActive ? 'bg-slate-700' : 'hover:bg-slate-700/50'}`}
                                >
                                    <p className={`text-xs ${color} flex items-center justify-center`}>
                                        <Icon size={12} className="mr-1"/>{product.charAt(0).toUpperCase() + product.slice(1)}
                                    </p>
                                    <p className="font-semibold">{formatCurrency(payoutScope[product])}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
                
                <div className="space-y-3">
                    {filteredCustomers.map(customer => (
                        <div key={customer.id} onClick={() => onSelectCustomer(customer)} className="bg-white border rounded-lg shadow-sm p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-150">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-lg text-gray-800">{customer.name}</p>
                                    <p className="text-sm text-gray-500">{customer.city && customer.area ? `${customer.city}, ${customer.area}`: (customer.city || 'Location not set')}</p>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <a href={`tel:${customer.contact}`} onClick={e => e.stopPropagation()} className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-blue-100"><Phone size={18}/></a>
                                    <a href={`https://wa.me/${customer.contact.replace(/\s/g, '')}`} onClick={e => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-green-100"><MessageSquare size={18}/></a>
                                </div>
                            </div>
                             <div className="border-t mt-3 pt-3 flex justify-between items-center">
                                <p className="text-xs font-semibold text-gray-500">Policy Status:</p>
                                <div className="flex items-center space-x-2">
                                    <PolicyStatusIndicator type="health" policy={customer.policies.health} />
                                    <PolicyStatusIndicator type="life" policy={customer.policies.life} />
                                    <PolicyStatusIndicator type="motor" policy={customer.policies.motor} />
                                </div>
                            </div>
                        </div>
                    ))}
                     {filteredCustomers.length === 0 && (
                        <div className="text-center py-10">
                            <p className="text-gray-500">No customers found.</p>
                            <p className="text-sm text-gray-400">Try adjusting your search or filter.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <BottomNavBar activeFilter={activeFilter} onFilterChange={setActiveFilter} counts={counts} />
    </>
    );
};

export default CustomerBookScreen;