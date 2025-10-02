import React, { useState } from 'react';
import { Customer, Agent } from '../types';
import CustomerBookScreen from './CustomerBookScreen';
import CustomerProfileScreen from './CustomerProfileScreen';
import CustomerFormScreen from './CustomerFormScreen';
import { mockCustomers, mockAgentData } from '../constants';

type View = 'book' | 'profile' | 'form';

const Dashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('book');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerToEdit, setCustomerToEdit] = useState<Partial<Customer> | null>(null);
  
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [agent, setAgent] = useState<Agent>(mockAgentData);

  const handleUpdateAgent = (updatedAgent: Agent) => {
    setAgent(updatedAgent);
  };

  const handleNavigateToProfile = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentView('profile');
  };

  const handleNavigateBackToBook = () => {
    setSelectedCustomer(null);
    setCustomerToEdit(null);
    setCurrentView('book');
  };

  const handleNavigateToForm = (customer?: Partial<Customer>) => {
    setCustomerToEdit(customer || null);
    setCurrentView('form');
  };

  const handleSaveCustomer = (customerData: Customer) => {
    if ('id' in customerData && customerData.id > 0 && customers.some(c => c.id === customerData.id)) {
      // Update existing customer
      setCustomers(customers.map(c => c.id === customerData.id ? customerData : c));
    } else {
      // Add new customer
      const newCustomer = { ...customerData, id: Date.now() };
      setCustomers([newCustomer, ...customers]);
    }
    handleNavigateBackToBook();
  };

  const renderContent = () => {
    switch (currentView) {
      case 'profile':
        return selectedCustomer && (
          <CustomerProfileScreen
            customer={selectedCustomer}
            onNavigateBack={handleNavigateBackToBook}
            onEdit={() => handleNavigateToForm(selectedCustomer)}
          />
        );
      case 'form':
        return (
          <CustomerFormScreen
            initialCustomer={customerToEdit}
            onSave={handleSaveCustomer}
            onCancel={handleNavigateBackToBook}
          />
        );
      case 'book':
      default:
        return (
          <CustomerBookScreen
            customers={customers}
            agent={agent}
            onUpdateAgent={handleUpdateAgent}
            onSelectCustomer={handleNavigateToProfile}
            onNavigateToAdd={handleNavigateToForm}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;