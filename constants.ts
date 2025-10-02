
import { Customer, Agent } from './types';

export const mockAgentData: Agent = {
    name: 'Rajesh Kumar',
    title: 'Certified Insurance Advisor',
    phone: '+919876512345',
    email: 'rajesh.k@pbpartners.com',
    photoUrl: 'https://picsum.photos/seed/agent/150'
};

export const mockCustomers: Customer[] = [
  { 
    id: 1, name: 'Rohan Sharma', contact: '+919876543210', alternateContact: '+919876511111', email: 'rohan.s@example.com',
    city: 'Mumbai', area: 'Andheri', fullAddress: '12B, Skyline Apartments, Andheri West', dob: '1988-05-15', maritalStatus: 'Married', occupation: 'Software Engineer',
    leadSource: 'Referral by Ankit Kumar',
    vehicleCount: 1,
    familyMembers: [
        { id: 101, name: 'Priya Sharma', relationship: 'Spouse', dob: '1990-03-22', age: 35 },
        { id: 102, name: 'Aarav Sharma', relationship: 'Son', dob: '2018-09-10', age: 7 },
    ],
    activityLog: [
      { id: 101, date: '2025-09-18', product: 'Health', activity: 'Quote Sent', remarks: 'Sent quote for Family Floater Plan A. CJ Link: xyz123'},
      { id: 102, date: '2025-09-16', product: 'General', activity: 'Initial Call', remarks: 'Discussed needs, client is interested in health.'},
    ],
    policies: {
      health: { status: 'Opportunity', reason: 'Family health cover needed.', tentativePremium: 18000, potentialPayout: 2700, followUpDate: '2025-09-25', isDeclined: false, leadDetails: { suggestedInsurer: 'HDFC Ergo', suggestedPlan: 'Optima Restore', suggestedSumInsured: 1000000 }, cjLink: 'https://example.com/quote/health/xyz123' },
      life: { status: 'Active', policies: [{ id: 'L1', insurer: 'LIC', plan: 'Jeevan Anand', planType: 'Endowment', sumInsured: 5000000, insuredName: 'Rohan Sharma', renewalDate: '2026-07-20' }] },
      motor: { status: 'Active', vehicles: [{ id: 'V1', regNo: 'MH02AB1234', mmv: 'Honda City VX', premium: 22000, idv: 850000, expiryDate: '2026-03-15', insurer: 'Bajaj Allianz' }] },
    }
  },
  { 
    id: 2, name: 'Priya Verma', contact: '+918765432109', alternateContact: null, email: 'priya.v@example.com',
    city: 'Delhi', area: 'Saket', fullAddress: 'A-45, First Floor, Saket', dob: '1992-11-20', maritalStatus: 'Single', occupation: 'Graphic Designer',
    leadSource: 'Website Inquiry', vehicleCount: 0, familyMembers: [],
    activityLog: [ { id: 201, date: '2025-09-19', product: 'Life', activity: 'Follow-up Scheduled', remarks: 'Set reminder for Oct 5th.'} ],
    policies: {
      health: { status: 'Active', policies: [{ id: 'H2', insurer: 'Star Health', plan: 'Young Star', sumInsured: 500000, premium: 25000, renewalDate: '2026-01-30' }] },
      life: { status: 'Opportunity', reason: 'Underinsured, needs a term plan.', tentativePremium: 15000, potentialPayout: 2250, followUpDate: '2025-10-05', isDeclined: false, leadDetails: { suggestedInsurer: 'Max Life', suggestedPlan: 'Smart Secure Plus', suggestedSumInsured: 10000000 }, cjLink: null },
      motor: { status: 'OutOfScope', reason: 'Does not own a vehicle.' },
    }
  },
  { 
    id: 3, name: 'Amit Patel', contact: '+917654321098', alternateContact: null, email: 'a.patel@example.com',
    city: 'Ahmedabad', area: 'Navrangpura', fullAddress: '7, Ashirwad Bunglows, Navrangpura', dob: '1984-02-10', maritalStatus: 'Married', occupation: 'Business Owner',
    leadSource: 'Walk-in', vehicleCount: 2, familyMembers: [{ id: 301, name: 'Mina Patel', relationship: 'Spouse', dob: '1986-04-15', age: 39 }],
    activityLog: [ { id: 301, date: '2025-09-12', product: 'Health', activity: 'Marked Declined', remarks: 'Client has sufficient corporate coverage for now.'} ],
    policies: {
      health: { status: 'Opportunity', reason: 'Top-up plan for parents.', isDeclined: true, declineReason: 'Has corporate health cover.' },
      life: { status: 'Opportunity', reason: 'Approaching 40, retirement plan.', tentativePremium: 50000, potentialPayout: 7500, followUpDate: null, isDeclined: false, leadDetails: { suggestedInsurer: 'ICICI Prudential', suggestedPlan: 'Signature Elite', suggestedSumInsured: 20000000 }, cjLink: 'https://example.com/quote/life/abc456' },
      motor: { status: 'Active', vehicles: [ { id: 'V3A', regNo: 'GJ01CD5678', mmv: 'Toyota Fortuner', premium: 45000, idv: 3200000, expiryDate: '2025-10-15', insurer: 'HDFC Ergo' }, { id: 'V3B', regNo: 'GJ01EF9012', mmv: 'Maruti Swift', premium: 12000, idv: 550000, expiryDate: '2026-05-10', insurer: 'Go Digit' } ] },
    }
  },
  { id: 4, name: 'Sunita Singh', contact: '+919988776655', city: 'Bengaluru', area: 'Koramangala', policies: { health: { status: 'Opportunity', potentialPayout: 1800 }, life: { status: 'Opportunity', potentialPayout: 1500 }, motor: { status: 'Opportunity', potentialPayout: 2850 }}},
  { id: 5, name: 'Vijay Kumar', contact: '+919123456789', city: 'Chennai', area: 'Adyar', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 4500 }, motor: { status: 'Active' }}},
  { id: 6, name: 'Anjali Mehta', contact: '+918234567890', city: 'Pune', area: 'Viman Nagar', policies: { health: { status: 'Opportunity', potentialPayout: 2200 }, life: { status: 'Active' }, motor: { status: 'OutOfScope' }}},
  { id: 7, name: 'Sandeep Sharma', contact: '+917345678901', city: 'Hyderabad', area: 'Banjara Hills', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 3200, followUpDate: '2025-09-28' }}},
  { id: 8, name: 'Kavita Iyer', contact: '+919456789012', city: 'Kolkata', area: 'Salt Lake', policies: { health: { status: 'Declined' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 9, name: 'Manish Gupta', contact: '+918567890123', city: 'Mumbai', area: 'Bandra', policies: { health: { status: 'Opportunity', potentialPayout: 5000 }, life: { status: 'Opportunity', potentialPayout: 6000 }, motor: { status: 'Active' }}},
  { id: 10, name: 'Deepa Krishnan', contact: '+917678901234', city: 'Bengaluru', area: 'Indiranagar', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 11, name: 'Arjun Nair', contact: '+919789012345', city: 'Delhi', area: 'Connaught Place', policies: { health: { status: 'Opportunity', potentialPayout: 1200 }, life: { status: 'Opportunity', potentialPayout: 2000 }, motor: { status: 'Opportunity', potentialPayout: 1800 }}},
  { id: 12, name: 'Pooja Reddy', contact: '+918890123456', city: 'Hyderabad', area: 'Jubilee Hills', policies: { health: { status: 'Active' }, life: { status: 'Declined' }, motor: { status: 'Opportunity', potentialPayout: 2500 }}},
  { id: 13, name: 'Rajesh Singh', contact: '+917901234567', city: 'Pune', area: 'Koregaon Park', policies: { health: { status: 'Opportunity', potentialPayout: 3000 }, life: { status: 'Active' }, motor: { status: 'Active', vehicles: [{ id: 'v13', regNo: 'MH12AB3456', mmv: 'Hyundai Creta', premium: 18000, idv: 1200000, expiryDate: '2025-10-05', insurer: 'ICICI Lombard' }] }}},
  { id: 14, name: 'Sneha Patel', contact: '+919012345678', city: 'Ahmedabad', area: 'SG Highway', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 8000 }, motor: { status: 'Active' }}},
  { id: 15, name: 'Alok Verma', contact: '+918123456789', city: 'Mumbai', area: 'Dadar', policies: { health: { status: 'Opportunity', potentialPayout: 2800 }, life: { status: 'Active' }, motor: { status: 'OutOfScope' }}},
  { id: 16, name: 'Nisha Agarwal', contact: '+917234567890', city: 'Delhi', area: 'Gurgaon', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 4000 }}},
  { id: 17, name: 'Harish Rao', contact: '+919345678901', city: 'Chennai', area: 'T. Nagar', policies: { health: { status: 'Opportunity', potentialPayout: 1900 }, life: { status: 'Opportunity', potentialPayout: 2200, followUpDate: '2025-09-26' }, motor: { status: 'Active' }}},
  { id: 18, name: 'Meena Kumari', contact: '+918456789012', city: 'Kolkata', area: 'New Town', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 19, name: 'Vikram Singh', contact: '+917567890123', city: 'Jaipur', area: 'C-Scheme', policies: { health: { status: 'Opportunity', potentialPayout: 2500 }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 2000 }}},
  { id: 20, name: 'Geeta Joshi', contact: '+919678901234', city: 'Chandigarh', area: 'Sector 17', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 3500 }, motor: { status: 'Declined' }}},
  { id: 21, name: 'Ravi Prasad', contact: '+918789012345', city: 'Bengaluru', area: 'Whitefield', policies: { health: { status: 'Opportunity', potentialPayout: 4200 }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 22, name: 'Swati Deshpande', contact: '+917890123456', city: 'Pune', area: 'Hinjewadi', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 5500 }, motor: { status: 'OutOfScope' }}},
  { id: 23, name: 'Ankit Tiwari', contact: '+919901234567', city: 'Mumbai', area: 'Powai', policies: { health: { status: 'Opportunity', potentialPayout: 3300 }, life: { status: 'Opportunity', potentialPayout: 4800 }, motor: { status: 'Opportunity', potentialPayout: 2100 }}},
  { id: 24, name: 'Divya Bhatia', contact: '+918012345678', city: 'Delhi', area: 'Noida', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active', vehicles: [{ id: 'v24', regNo: 'DL08XY1234', mmv: 'Kia Seltos', premium: 25000, idv: 1500000, expiryDate: '2025-10-20', insurer: 'HDFC Ergo' }] }}},
  { id: 25, name: 'Manoj Kumar', contact: '+917123456789', city: 'Hyderabad', area: 'Gachibowli', policies: { health: { status: 'Declined' }, life: { status: 'Opportunity', potentialPayout: 7000 }, motor: { status: 'Active' }}},
  { id: 26, name: 'Shreya Ghosh', contact: '+919234567890', city: 'Kolkata', area: 'Park Street', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 27, name: 'Aditya Narayan', contact: '+918345678901', city: 'Chennai', area: 'Velachery', policies: { health: { status: 'Opportunity', potentialPayout: 2600 }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 1900 }}},
  { id: 28, name: 'Ishita Sharma', contact: '+917456789012', city: 'Jaipur', area: 'Vaishali Nagar', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 3800 }, motor: { status: 'Active' }}},
  { id: 29, name: 'Varun Kapoor', contact: '+919567890123', city: 'Chandigarh', area: 'Mohali', policies: { health: { status: 'Opportunity', potentialPayout: 2000 }, life: { status: 'Opportunity', potentialPayout: 2500, followUpDate: '2025-09-24' }, motor: { status: 'Active' }}},
  { id: 30, name: 'Tanvi Shah', contact: '+918678901234', city: 'Ahmedabad', area: 'Bopal', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'OutOfScope' }}},
  { id: 31, name: 'Rohit Mishra', contact: '+917789012345', city: 'Lucknow', area: 'Gomti Nagar', policies: { health: { status: 'Opportunity', potentialPayout: 2300 }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 1500 }}},
  { id: 32, name: 'Sakshi Agarwal', contact: '+919890123456', city: 'Indore', area: 'Vijay Nagar', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 4000 }, motor: { status: 'Active' }}},
  { id: 33, name: 'Vivek Oberoi', contact: '+918901234567', city: 'Mumbai', area: 'Juhu', policies: { health: { status: 'Opportunity', potentialPayout: 6000 }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 34, name: 'Neha Bhasin', contact: '+917012345678', city: 'Delhi', area: 'Dwarka', policies: { health: { status: 'Active' }, life: { status: 'Declined' }, motor: { status: 'Declined' }}},
  { id: 35, name: 'Karan Mehra', contact: '+919123450987', city: 'Pune', area: 'Baner', policies: { health: { status: 'Opportunity', potentialPayout: 2400 }, life: { status: 'Opportunity', potentialPayout: 3200 }, motor: { status: 'Active' }}},
  { id: 36, name: 'Tanya Singh', contact: '+918234561098', city: 'Bengaluru', area: 'HSR Layout', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 3500 }}},
  { id: 37, name: 'Sumit Khanna', contact: '+917345672109', city: 'Hyderabad', area: 'Kukatpally', policies: { health: { status: 'Opportunity', potentialPayout: 2800 }, life: { status: 'Active' }, motor: { status: 'OutOfScope' }}},
  { id: 38, name: 'Ritika Jain', contact: '+919456783210', city: 'Jaipur', area: 'Malviya Nagar', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 5000 }, motor: { status: 'Active', vehicles: [{ id: 'v38', regNo: 'RJ14DE5678', mmv: 'Tata Nexon', premium: 15000, idv: 900000, expiryDate: '2025-10-18', insurer: 'Tata AIG' }] }}},
  { id: 39, name: 'Ashish Choudhary', contact: '+918567894321', city: 'Mumbai', area: 'Chembur', policies: { health: { status: 'Opportunity', potentialPayout: 3100 }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 2600 }}},
  { id: 40, name: 'Shilpa Shetty', contact: '+917678905432', city: 'Delhi', area: 'Rohini', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 6500 }, motor: { status: 'Active' }}},
  { id: 41, name: 'Mohit Raina', contact: '+919789016543', city: 'Pune', area: 'Wakad', policies: { health: { status: 'Opportunity', potentialPayout: 2000 }, life: { status: 'Active' }, motor: { status: 'Declined' }}},
  { id: 42, name: 'Esha Gupta', contact: '+918890127654', city: 'Chandigarh', area: 'Zirakpur', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 43, name: 'Sameer Ahuja', contact: '+917901238765', city: 'Lucknow', area: 'Indira Nagar', policies: { health: { status: 'Opportunity', potentialPayout: 2200 }, life: { status: 'Opportunity', potentialPayout: 3000 }, motor: { status: 'Opportunity', potentialPayout: 1700 }}},
  { id: 44, name: 'Parul Yadav', contact: '+919012349876', city: 'Indore', area: 'Rau', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'OutOfScope' }}},
  { id: 45, name: 'Nakul Mehta', contact: '+918123450987', city: 'Mumbai', area: 'Thane', policies: { health: { status: 'Opportunity', potentialPayout: 4500, followUpDate: '2025-09-29' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 46, name: 'Riya Sen', contact: '+917234561098', city: 'Kolkata', area: 'Tollygunge', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 9000 }, motor: { status: 'Active' }}},
  { id: 47, name: 'Chetan Bhagat', contact: '+919345672109', city: 'Mumbai', area: 'Worli', policies: { health: { status: 'Declined' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 48, name: 'Dia Mirza', contact: '+918456783210', city: 'Hyderabad', area: 'Madhapur', policies: { health: { status: 'Opportunity', potentialPayout: 3800 }, life: { status: 'Opportunity', potentialPayout: 5200 }, motor: { status: 'Active' }}},
  { id: 49, name: 'Emraan Hashmi', contact: '+917567894321', city: 'Mumbai', area: 'Pali Hill', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 50, name: 'Soha Ali Khan', contact: '+919678905432', city: 'Delhi', area: 'Vasant Kunj', policies: { health: { status: 'Opportunity', potentialPayout: 2800 }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 2100 }}},
  { id: 51, name: 'Kunal Kapoor', contact: '+918789016543', city: 'Mumbai', area: 'Lokhandwala', policies: { health: { status: 'Active' }, life: { status: 'Opportunity', potentialPayout: 7500 }, motor: { status: 'OutOfScope' }}},
  { id: 52, name: 'Gul Panag', contact: '+917890127654', city: 'Chandigarh', area: 'Sector 9', policies: { health: { status: 'Opportunity', potentialPayout: 2600 }, life: { status: 'Active' }, motor: { status: 'Active' }}},
  { id: 53, name: 'Abhay Deol', contact: '+919901238765', city: 'Mumbai', area: 'Versova', policies: { health: { status: 'Active' }, life: { status: 'Active' }, motor: { status: 'Opportunity', potentialPayout: 4300, followUpDate: '2025-10-01' }}},
];
