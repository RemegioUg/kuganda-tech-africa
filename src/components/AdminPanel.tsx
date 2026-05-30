import React, { useState, useEffect } from 'react';
import { Language, User, Loan, Farmer } from '../types';
import { TRANSLATIONS, StorageService } from '../data';
import { 
  Check, X, Download, TrendingUp, Users, ShieldAlert, Award, Search, 
  FileSpreadsheet, UserPlus, Trash2, Edit2, MessageSquare, Briefcase, 
  Layers, MapPin, Thermometer, Droplet, Eye, ShieldCheck, Landmark, RotateCcw
} from 'lucide-react';

interface AdminPanelProps {
  language: Language;
  currUser: User | null;
  onRefreshData: () => void;
  onAdminLogout?: () => void;
}

export default function AdminPanel({ language, currUser, onRefreshData, onAdminLogout }: AdminPanelProps) {
  const t = TRANSLATIONS[language];
  const [activeAdminTab, setActiveAdminTab] = useState<'loans' | 'farmers' | 'inquiries' | 'admins' | 'users'>('loans');
  
  // Custom confirmation modal state for safe admin checks
  const [pendingConfirm, setPendingConfirm] = useState<{
    type: 'approve' | 'reject' | 'paid' | 'deleteLoan' | 'deleteFarmer' | 'resolveInquiry' | 'deleteInquiry';
    targetId: string;
    title: string;
    description: string;
    detailsList: { label: string; value: string }[];
    theme: 'primary' | 'red' | 'amber' | 'green';
  } | null>(null);

  // Search & Filters
  const [loanSearch, setLoanSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [farmerSearch, setFarmerSearch] = useState('');
  const [feedback, setFeedback] = useState('');

  // Local state for interactive actions
  const [loans, setLoans] = useState<Loan[]>([]);
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  
  // Admins state
  const [admins, setAdmins] = useState<any[]>([]);
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<any | null>(null);
  
  // Admin form fields
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminUsername, setNewAdminUsername] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [newAdminIsActive, setNewAdminIsActive] = useState(true);

  // Users state
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userSearchTerm, setUserSearchTerm] = useState('');

  // User form fields
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState<'farmer' | 'admin'>('farmer');
  const [newUserLang, setNewUserLang] = useState<Language>('en');

  // Detailed risk auditor modal
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [adminMemo, setAdminMemo] = useState('');
  const [savedMemos, setSavedMemos] = useState<Record<string, string>>({}); // loanId -> notes

  // Farmer credit adjustment modal variables
  const [editingFarmer, setEditingFarmer] = useState<Farmer | null>(null);
  const [tempScore, setTempScore] = useState(650);

  // Custom Farmer creation
  const [showAddFarmer, setShowAddFarmer] = useState(false);
  const [newFarmerName, setNewFarmerName] = useState('');
  const [newFarmerPhone, setNewFarmerPhone] = useState('');
  const [newFarmerCrop, setNewFarmerCrop] = useState('Maize');
  const [newFarmerAcreage, setNewFarmerAcreage] = useState(5);
  const [newFarmerDistrict, setNewFarmerDistrict] = useState('Jinja');
  const [newFarmerCountry, setNewFarmerCountry] = useState<'Uganda' | 'Kenya' | 'Rwanda'>('Uganda');

  // Load Data
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    // Standard data fetch
    const currentLoans = StorageService.get<Loan[]>('kuganda_loans');
    const currentFarmers = StorageService.get<Farmer[]>('kuganda_farmers');
    const currentUsers = StorageService.get<User[]>('kuganda_users');
    const currentInquiries = StorageService.get<any[]>('kuganda_inquiries');

    setLoans(currentLoans);
    setFarmers(currentFarmers);
    setUsers(currentUsers);
    setInquiries(currentInquiries || []);

    // Load admin nodes list
    const currentAdmins = JSON.parse(localStorage.getItem('kuganda_admins') || '[]');
    if (currentAdmins.length === 0) {
      const defaultAdmins = [
        { id: 'admin-1', username: 'admin', password: 'admin1234', name: 'Main Admin', isActive: true, role: 'admin', createdAt: new Date().toISOString() }
      ];
      localStorage.setItem('kuganda_admins', JSON.stringify(defaultAdmins));
      setAdmins(defaultAdmins);
    } else {
      setAdmins(currentAdmins);
    }

    // Read saved administrative memos
    const memos = JSON.parse(localStorage.getItem('kuganda_admin_memos') || '{}');
    setSavedMemos(memos);
  };

  // Re-write back and trigger refresh
  const syncAndReload = (updatedLoans: Loan[], updatedFarmers: Farmer[], updatedInquiries?: any[]) => {
    StorageService.set('kuganda_loans', updatedLoans);
    StorageService.set('kuganda_farmers', updatedFarmers);
    if (updatedInquiries) {
      StorageService.set('kuganda_inquiries', updatedInquiries);
    }
    loadAllData();
    onRefreshData();
  };

  // KPI Calculations
  const totalDisbursed = loans.reduce((acc, l) => {
    return (l.status === 'Approved' || l.status === 'Paid' || l.status === 'Overdue') ? acc + l.amountUgx : acc;
  }, 0);
  
  const totalRepaymentsReceived = loans.reduce((acc, l) => {
    return l.status === 'Paid' ? acc + l.repaymentAmountUgx : acc;
  }, 0);

  const avgCreditScore = farmers.length > 0 
    ? Math.round(farmers.reduce((acc, f) => acc + f.creditScore, 0) / farmers.length) 
    : 650;

  // Filter Loans List
  const filteredLoans = loans.filter(l => {
    const matchesSearch = l.farmerName.toLowerCase().includes(loanSearch.toLowerCase()) || 
                          l.phoneNumber.includes(loanSearch) || 
                          (l.purpose || '').toLowerCase().includes(loanSearch.toLowerCase()) ||
                          l.cropType.toLowerCase().includes(loanSearch.toLowerCase());
    const matchesStatus = filterStatus === 'All' || l.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Filter Farmers List
  const filteredFarmers = farmers.filter(f => {
    // Cross reference name from user id
    const matchedUser = users.find(u => u.id === f.userId);
    const nameStr = matchedUser ? matchedUser.name : 'Unknown Farmer';
    const matchesSearch = nameStr.toLowerCase().includes(farmerSearch.toLowerCase()) || 
                          f.district.toLowerCase().includes(farmerSearch.toLowerCase()) ||
                          f.nationalId.includes(farmerSearch);
    return matchesSearch;
  });

  // Action: Approve Loan (Executed after confirmation)
  const executeApprove = (loanId: string) => {
    const updated = [...loans];
    const idx = updated.findIndex(l => l.id === loanId);
    if (idx !== -1) {
      updated[idx].status = 'Approved';
      updated[idx].approvedDate = new Date().toISOString().substring(0, 10);
      
      // Update notifications
      const allNotifs = StorageService.get<any[]>('kuganda_notifications');
      allNotifs.push({
        id: 'notif-' + Math.random().toString(36).substring(2, 9),
        userId: updated[idx].farmerId,
        title: 'Micro-Loan Approved',
        message: `Your loan of UGX ${new Intl.NumberFormat().format(updated[idx].amountUgx)} has been approved by the Credit Director. Funds are disbursed to MTN/Airtel/M-Pesa.`,
        read: false,
        type: 'loan',
        createdAt: new Date().toISOString()
      });
      StorageService.set('kuganda_notifications', allNotifs);

      // Save admin memo if available
      if (adminMemo) {
        const memos = { ...savedMemos, [loanId]: adminMemo };
        localStorage.setItem('kuganda_admin_memos', JSON.stringify(memos));
        setSavedMemos(memos);
      }

      setFeedback('✅ Loan application APPROVED successfully!');
      setTimeout(() => setFeedback(''), 3000);
      setSelectedLoan(null);
      syncAndReload(updated, farmers);
    }
  };

  // Action: Reject Loan (Executed after confirmation)
  const executeReject = (loanId: string) => {
    const updated = [...loans];
    const idx = updated.findIndex(l => l.id === loanId);
    if (idx !== -1) {
      updated[idx].status = 'Rejected';

      // Update notifications
      const allNotifs = StorageService.get<any[]>('kuganda_notifications');
      allNotifs.push({
        id: 'notif-' + Math.random().toString(36).substring(2, 9),
        userId: updated[idx].farmerId,
        title: 'Application Rejected',
        message: `Your loan of UGX ${new Intl.NumberFormat().format(updated[idx].amountUgx)} could not be processed under initial credit scoring.`,
        read: false,
        type: 'loan',
        createdAt: new Date().toISOString()
      });
      StorageService.set('kuganda_notifications', allNotifs);

      setFeedback('❌ Loan application REJECTED successfully.');
      setTimeout(() => setFeedback(''), 3000);
      setSelectedLoan(null);
      syncAndReload(updated, farmers);
    }
  };

  // Action: Record Repayment (Paid) Manually (Executed after confirmation)
  const executeMarkAsPaid = (loanId: string) => {
    const updated = [...loans];
    const idx = updated.findIndex(l => l.id === loanId);
    if (idx !== -1) {
      updated[idx].status = 'Paid';

      // Save a payment transaction internally
      const repayments = StorageService.get<any[]>('kuganda_repayments');
      repayments.push({
        id: 'rep-' + Math.random().toString(36).substring(2, 9),
        loanId: loanId,
        farmerId: updated[idx].farmerId,
        amountPaidUgx: updated[idx].repaymentAmountUgx,
        paymentMethod: 'Mobile Money (MTN)',
        paymentDate: new Date().toISOString().substring(0, 10),
        transactionReference: 'ADM-MANUAL-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
        statusString: 'Verified'
      });
      StorageService.set('kuganda_repayments', repayments);

      // Notify user
      const allNotifs = StorageService.get<any[]>('kuganda_notifications');
      allNotifs.push({
        id: 'notif-' + Math.random().toString(36).substring(2, 9),
        userId: updated[idx].farmerId,
        title: 'Payment Received & Verified',
        message: `Kuganda verified your final harvest payback of UGX ${new Intl.NumberFormat().format(updated[idx].repaymentAmountUgx)}! High confidence rating unlocked!`,
        read: false,
        type: 'loan',
        createdAt: new Date().toISOString()
      });
      StorageService.set('kuganda_notifications', allNotifs);

      setFeedback('💰 Manual verification success! Received final repayment of UGX ' + new Intl.NumberFormat().format(updated[idx].repaymentAmountUgx));
      setTimeout(() => setFeedback(''), 3000);
      setSelectedLoan(null);
      syncAndReload(updated, farmers);
    }
  };

  // Action: Reset/Delete loan application row (Executed after confirmation)
  const executeDeleteLoan = (loanId: string) => {
    const updated = loans.filter(l => l.id !== loanId);
    setFeedback('🗑️ Loan application row removed.');
    setTimeout(() => setFeedback(''), 2500);
    syncAndReload(updated, farmers);
    setSelectedLoan(null);
  };

  // Interactive Prompt Triggers to safeguard each operation before execution
  const handleApprove = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    setPendingConfirm({
      type: 'approve',
      targetId: loanId,
      title: 'Authorize Disbursal?',
      description: 'Are you absolutely sure you want to approve this cooperative credit application? Approved funds are instantly queued for telecom transfer to their subscriber money wallet.',
      detailsList: [
        { label: 'Smallholder Farmer', value: loan.farmerName },
        { label: 'Agronomy Input', value: `${loan.cropType} (${loan.farmSize} Acres)` },
        { label: 'Capital Amount', value: `UGX ${new Intl.NumberFormat().format(loan.amountUgx)}` },
        { label: 'Tel Account', value: loan.phoneNumber }
      ],
      theme: 'green'
    });
  };

  const handleReject = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    setPendingConfirm({
      type: 'reject',
      targetId: loanId,
      title: 'Reject Credit Application?',
      description: 'This actions rejects the request. A credit score warning notification will be broadcast onto the subscriber’s mobile handset.',
      detailsList: [
        { label: 'Smallholder Farmer', value: loan.farmerName },
        { label: 'Crop Purpose', value: loan.purpose },
        { label: 'Principal Blocked', value: `UGX ${new Intl.NumberFormat().format(loan.amountUgx)}` }
      ],
      theme: 'red'
    });
  };

  const handleMarkAsPaid = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    setPendingConfirm({
      type: 'paid',
      targetId: loanId,
      title: 'Mark Harvest Debt as Settled?',
      description: 'Verifies physical collection of crop harvest and pays off the active principal. The farmer’s baseline score ranking is dynamic-upgraded instantly.',
      detailsList: [
        { label: 'Smallholder Farmer', value: loan.farmerName },
        { label: 'Harvest Collection payback', value: `UGX ${new Intl.NumberFormat().format(loan.repaymentAmountUgx)}` },
        { label: 'Reference Track', value: loan.id }
      ],
      theme: 'amber'
    });
  };

  const handleDeleteLoan = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;
    setPendingConfirm({
      type: 'deleteLoan',
      targetId: loanId,
      title: 'Permanent Application Reset?',
      description: 'Warning: Wiping this credit row permanently clears all transaction histories and metadata logs on the local device. This is irreversible.',
      detailsList: [
        { label: 'Smallholder Farmer', value: loan.farmerName },
        { label: 'Original Principal requested', value: `UGX ${new Intl.NumberFormat().format(loan.amountUgx)}` },
        { label: 'Registry ID', value: loan.id }
      ],
      theme: 'red'
    });
  };

  // Action: Update Farmer Credit Score
  const handleUpdateCreditScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFarmer) return;

    const updatedFarmers = [...farmers];
    const index = updatedFarmers.findIndex(f => f.id === editingFarmer.id);
    if (index !== -1) {
      updatedFarmers[index].creditScore = tempScore;
      
      setFeedback(`📈 Credit score on ${editingFarmer.nationalId} customized to ${tempScore}!`);
      setTimeout(() => setFeedback(''), 2500);
      setEditingFarmer(null);
      syncAndReload(loans, updatedFarmers);
    }
  };

  // Action: Admin Override New Farmer Add
  const handleAddFarmerAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFarmerName || !newFarmerPhone || !newFarmerDistrict) {
      alert('Kindly fill in all farmer details.');
      return;
    }

    // Check if user exists, else instantiate
    const allUsers = [...users];
    const userId = 'u-' + Math.random().toString(36).substring(2, 9);
    
    // Check if phone matches any
    const existingUser = allUsers.find(u => u.phoneNumber === newFarmerPhone);
    const finalUserId = existingUser ? existingUser.id : userId;

    if (!existingUser) {
      allUsers.push({
        id: finalUserId,
        name: newFarmerName,
        phoneNumber: newFarmerPhone,
        role: 'farmer',
        language: 'en',
        createdAt: new Date().toISOString()
      });
      StorageService.set('kuganda_users', allUsers);
    }

    // Save farmer entity
    const newFarmer: Farmer = {
      id: finalUserId,
      userId: finalUserId,
      farmSizeAcres: Number(newFarmerAcreage),
      primaryCrop: newFarmerCrop,
      district: newFarmerDistrict,
      country: newFarmerCountry,
      harvestHistoryAvgUgx: 1800000,
      nationalId: 'NID-' + Math.floor(100000 + Math.random() * 900000),
      creditScore: 720
    };

    const updatedFarmers = [...farmers, newFarmer];
    setFeedback(`👨‍🌾 Farmer ${newFarmerName} register-bypassed onto East African Database safely.`);
    setTimeout(() => setFeedback(''), 3000);
    
    // Clear state
    setNewFarmerName('');
    setNewFarmerPhone('');
    setNewFarmerDistrict('');
    setShowAddFarmer(false);

    syncAndReload(loans, updatedFarmers);
  };

  // Action: Delete Farmer Record Cascade (Executed after confirmation)
  const executeDeleteFarmer = (farmerId: string) => {
    const updatedFarmers = farmers.filter(f => f.id !== farmerId);
    // clean associated loans
    const updatedLoans = loans.filter(l => l.farmerId !== farmerId);
    
    setFeedback('🗑️ Farmer and cascading historical applications deleted completely.');
    setTimeout(() => setFeedback(''), 2500);
    syncAndReload(updatedLoans, updatedFarmers);
  };

  // Action: Resolve Support Inquiry (Executed after confirmation)
  const executeResolveInquiry = (inqId: string) => {
    const updatedInqs = inquiries.map(inq => {
      if (inq.id === inqId) {
        return { ...inq, status: 'Resolved' };
      }
      return inq;
    });
    setFeedback('📬 Inquiry marked as "Contacted / Resolved".');
    setTimeout(() => setFeedback(''), 2500);
    syncAndReload(loans, farmers, updatedInqs);
  };

  // Action: Delete Support Inquiry (Executed after confirmation)
  const executeDeleteInquiry = (inqId: string) => {
    const updatedInqs = inquiries.filter(inq => inq.id !== inqId);
    setFeedback('🗑️ Support inquiry document flushed from edge caching.');
    setTimeout(() => setFeedback(''), 2500);
    syncAndReload(loans, farmers, updatedInqs);
  };

  // Safe Interactive Confirmation prompts
  const handleDeleteFarmer = (farmerId: string) => {
    const farmer = farmers.find(f => f.id === farmerId);
    if (!farmer) return;
    const mUser = users.find(u => u.id === farmer.userId);
    const farmerName = mUser ? mUser.name : 'Independent Smallholder';
    setPendingConfirm({
      type: 'deleteFarmer',
      targetId: farmerId,
      title: 'De-register Farmer Profile?',
      description: 'WARNING: This will completely erase this farmer from the regional east-african directory and cascade delete all active loan histories linked to them. This cannot be undone.',
      detailsList: [
        { label: 'Farmer Name', value: farmerName },
        { label: 'National ID Number', value: farmer.nationalId },
        { label: 'District Location', value: farmer.district }
      ],
      theme: 'red'
    });
  };

  const handleResolveInquiry = (inqId: string) => {
    const inq = inquiries.find(i => i.id === inqId);
    if (!inq) return;
    setPendingConfirm({
      type: 'resolveInquiry',
      targetId: inqId,
      title: 'Mark Inquiry as Resolved?',
      description: 'Confirm that a district representative has contacted this cooperative group and provided localized assistance.',
      detailsList: [
        { label: 'Leader Name', value: inq.name },
        { label: 'Cooperative Unit', value: inq.coopName },
        { label: 'Assigned District', value: inq.district }
      ],
      theme: 'primary'
    });
  };

  const handleDeleteInquiry = (inqId: string) => {
    const inq = inquiries.find(i => i.id === inqId);
    if (!inq) return;
    setPendingConfirm({
      type: 'deleteInquiry',
      targetId: inqId,
      title: 'Flush Inquiry Record?',
      description: 'Are you sure you want to clean this contact submission permanently from the edge registry log?',
      detailsList: [
        { label: 'Submitted By', value: inq.name },
        { label: 'Cooperative Unit', value: inq.coopName }
      ],
      theme: 'red'
    });
  };

  // Coordinates internal execution of verified triggers
  const handleExecuteAction = () => {
    if (!pendingConfirm) return;
    const { type, targetId } = pendingConfirm;
    
    if (type === 'approve') {
      executeApprove(targetId);
    } else if (type === 'reject') {
      executeReject(targetId);
    } else if (type === 'paid') {
      executeMarkAsPaid(targetId);
    } else if (type === 'deleteLoan') {
      executeDeleteLoan(targetId);
    } else if (type === 'deleteFarmer') {
      executeDeleteFarmer(targetId);
    } else if (type === 'resolveInquiry') {
      executeResolveInquiry(targetId);
    } else if (type === 'deleteInquiry') {
      executeDeleteInquiry(targetId);
    }
    
    setPendingConfirm(null);
  };

  // Master CSV report export
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'InquiryID,CooperativeFarmerName,ContactPhone,District,CooperativeUnit,AppliedPurposes,Status,RecDate\n';
    
    loans.forEach(l => {
      csvContent += `${l.id},"${l.farmerName}",${l.phoneNumber},"${l.cropType}",${l.amountUgx},"${l.purpose}",${l.status},${l.appliedDate}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Kuganda_Credit_Audit_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setFeedback('📊 Excel CSV master transcript exported successfully!');
    setTimeout(() => setFeedback(''), 2500);
  };

  // Save Memo callback
  const handleSaveMemo = (loanId: string) => {
    const memos = { ...savedMemos, [loanId]: adminMemo };
    localStorage.setItem('kuganda_admin_memos', JSON.stringify(memos));
    setSavedMemos(memos);
    setFeedback('📝 Administrative auditor note logged to application ID ' + loanId);
    setTimeout(() => setFeedback(''), 2000);
  };

  // --- NEW WORKSPACE HANDLERS: ADMIN AND USER MANAGEMENT ---
  
  // Submit new admin node profile
  const handleAddAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminUsername.trim() || !newAdminPassword.trim() || !newAdminName.trim()) {
      setFeedback('⚠️ Please fill in all administrator key credentials.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const isDuplicate = admins.some(a => a.username.toLowerCase() === newAdminUsername.toLowerCase().trim());
    if (isDuplicate) {
      setFeedback('⚠️ Security node username already registered inside admin matrix.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const newAdmin = {
      id: 'admin-' + Date.now(),
      name: newAdminName.trim(),
      username: newAdminUsername.trim(),
      password: newAdminPassword.trim(),
      isActive: newAdminIsActive,
      role: 'admin',
      createdAt: new Date().toISOString()
    };

    const updated = [...admins, newAdmin];
    localStorage.setItem('kuganda_admins', JSON.stringify(updated));
    setAdmins(updated);
    
    // reset form fields
    setNewAdminName('');
    setNewAdminUsername('');
    setNewAdminPassword('');
    setNewAdminIsActive(true);
    setShowAddAdmin(false);

    setFeedback('🔐 Registered security administrator node successfully!');
    setTimeout(() => setFeedback(''), 2500);
  };

  // Submit update for an admin node
  const handleUpdateAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin) return;
    if (!editingAdmin.username.trim() || !editingAdmin.password.trim() || !editingAdmin.name.trim()) {
      setFeedback('⚠️ Administrator fields cannot be left empty.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const isDuplicate = admins.some(
      a => a.id !== editingAdmin.id && a.username.toLowerCase() === editingAdmin.username.toLowerCase().trim()
    );
    if (isDuplicate) {
      setFeedback('⚠️ Username already exists inside security admin matrix.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const updated = admins.map(a => (a.id === editingAdmin.id ? { ...editingAdmin, username: editingAdmin.username.trim(), name: editingAdmin.name.trim() } : a));
    localStorage.setItem('kuganda_admins', JSON.stringify(updated));
    setAdmins(updated);
    setEditingAdmin(null);

    setFeedback('🔐 Security-node administrator credentials updated!');
    setTimeout(() => setFeedback(''), 2500);
  };

  // Toggle admin active state directly from the node table list
  const handleToggleAdminStatus = (adminId: string) => {
    const updated = admins.map(a => {
      if (a.id === adminId) {
        // Prevent disabling the very last administrative node
        const activeCount = admins.filter(x => x.isActive).length;
        if (a.isActive && activeCount <= 1) {
          setFeedback('⚠️ Cannot disable the only active administrative node in this cluster.');
          setTimeout(() => setFeedback(''), 3000);
          return a;
        }
        return { ...a, isActive: !a.isActive };
      }
      return a;
    });
    localStorage.setItem('kuganda_admins', JSON.stringify(updated));
    setAdmins(updated);
    setFeedback('🔐 Security state toggled for the selected administrator node.');
    setTimeout(() => setFeedback(''), 2000);
  };

  // Submit manual registration for a standard user account
  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserPhone.trim()) {
      setFeedback('⚠️ Phone number and Full Name are mandatory fields.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const currentUsers = StorageService.get<User[]>('kuganda_users');
    const isDuplicate = currentUsers.some(u => u.phoneNumber === newUserPhone.trim());
    if (isDuplicate) {
      setFeedback('⚠️ A user with this phone number is already registered.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const newUserObj: User = {
      id: 'usr-' + Date.now(),
      name: newUserName.trim(),
      phoneNumber: newUserPhone.trim(),
      role: newUserRole,
      language: newUserLang,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...currentUsers, newUserObj];
    StorageService.set('kuganda_users', updatedUsers);
    
    if (newUserRole === 'farmer') {
      const currentFarmers = StorageService.get<Farmer[]>('kuganda_farmers');
      const newFarmerObj: Farmer = {
        id: newUserObj.id,
        userId: newUserObj.id,
        farmSizeAcres: 2.5,
        primaryCrop: 'Maize',
        district: 'Jinja',
        country: 'Uganda',
        harvestHistoryAvgUgx: 1200000,
        nationalId: 'ID-AUTO-' + Math.floor(100000 + Math.random() * 900000),
        creditScore: 650
      };
      StorageService.set('kuganda_farmers', [...currentFarmers, newFarmerObj]);
    }

    // Reset inputs
    setNewUserName('');
    setNewUserPhone('');
    setNewUserRole('farmer');
    setNewUserLang('en');
    setShowAddUser(false);
    
    loadAllData();
    onRefreshData();

    setFeedback('👤 Manually deployed new standard cooperative account!');
    setTimeout(() => setFeedback(''), 2500);
  };

  // Submit update for a standard user account
  const handleUpdateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    if (!editingUser.name.trim() || !editingUser.phoneNumber.trim()) {
      setFeedback('⚠️ Mandatory fields cannot be empty.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const currentUsers = StorageService.get<User[]>('kuganda_users');
    // Check duplicate phone
    const isDuplicate = currentUsers.some(
      u => u.id !== editingUser.id && u.phoneNumber === editingUser.phoneNumber.trim()
    );
    if (isDuplicate) {
      setFeedback('⚠️ Phone number is already registered to another user.');
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const updatedUsers = currentUsers.map(u => u.id === editingUser.id ? { ...editingUser, name: editingUser.name.trim(), phoneNumber: editingUser.phoneNumber.trim() } : u);
    StorageService.set('kuganda_users', updatedUsers);
    
    setEditingUser(null);
    loadAllData();
    onRefreshData();

    setFeedback('👤 System user account updated successfully.');
    setTimeout(() => setFeedback(''), 2500);
  };

  // Cascade delete a standard user profile
  const handleDeleteUser = (userId: string) => {
    if (window.confirm("CRITICAL WARNING: Are you sure you want to completely delete this user and purge all matching system indexes? This action cannot be undone.")) {
      const currentUsers = StorageService.get<User[]>('kuganda_users');
      const updatedUsers = currentUsers.filter(u => u.id !== userId);
      StorageService.set('kuganda_users', updatedUsers);

      const currentFarmers = StorageService.get<Farmer[]>('kuganda_farmers');
      const updatedFarmers = currentFarmers.filter(f => f.userId !== userId);
      StorageService.set('kuganda_farmers', updatedFarmers);

      const currentLoans = StorageService.get<Loan[]>('kuganda_loans');
      const updatedLoans = currentLoans.filter(l => l.farmerId !== userId);
      StorageService.set('kuganda_loans', updatedLoans);

      loadAllData();
      onRefreshData();
      setFeedback('🗑️ User account, farmer profile & loan histories purged from database.');
      setTimeout(() => setFeedback(''), 2500);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-cream/10 font-sans selection:bg-accent/20 w-full">
      
      {/* Sidebar (Left side menu) */}
      <aside className="w-full md:w-80 bg-[#0F2015] text-[#EAEDEB] border-r border-[#1B6B3A]/30 flex flex-col p-6 justify-between flex-shrink-0 animate-fade-in">
        <div className="space-y-8">
          {/* Logo Badge */}
          <div className="flex items-center gap-3 border-b border-white/10 pb-6">
            <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-md">
              <span className="font-extrabold text-xl">K</span>
            </div>
            <div>
              <span className="font-extrabold text-lg text-white block tracking-tight">Kuganda Portal</span>
              <span className="text-[10px] text-accent font-extrabold font-mono uppercase tracking-widest block -mt-1">
                ⚙ SECURED NODE
              </span>
            </div>
          </div>

          {/* Nav Items Group */}
          <div className="space-y-2">
            <span className="text-[9px] text-[#A6C0B0] font-extrabold tracking-widest uppercase block mb-3 font-mono">
              Cooperative Actions
            </span>
            
            <button
              onClick={() => { setActiveAdminTab('loans'); setFilterStatus('All'); }}
              className={`w-full text-left font-sans font-bold text-xs px-4 py-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                activeAdminTab === 'loans' 
                  ? 'bg-primary text-white shadow-lg border border-primary-light/10 font-black' 
                  : 'hover:bg-white/5 text-zinc-300'
              }`}
            >
              <Briefcase size={16} className={activeAdminTab === 'loans' ? 'text-accent' : 'text-zinc-400'} />
              <span>Micro-Credits Queue ({loans.length})</span>
            </button>

            <button
              onClick={() => { setActiveAdminTab('farmers'); }}
              className={`w-full text-left font-sans font-bold text-xs px-4 py-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                activeAdminTab === 'farmers' 
                  ? 'bg-primary text-white shadow-lg border border-primary-light/10 font-black' 
                  : 'hover:bg-white/5 text-zinc-300'
              }`}
            >
              <Users size={16} className={activeAdminTab === 'farmers' ? 'text-accent' : 'text-zinc-400'} />
              <span>Farmers Registry ({farmers.length})</span>
            </button>

            <button
              onClick={() => { setActiveAdminTab('users'); }}
              className={`w-full text-left font-sans font-bold text-xs px-4 py-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                activeAdminTab === 'users' 
                  ? 'bg-primary text-white shadow-lg border border-primary-light/10 font-black' 
                  : 'hover:bg-white/5 text-zinc-300'
              }`}
            >
              <Users size={16} className={activeAdminTab === 'users' ? 'text-accent' : 'text-zinc-400'} />
              <span>User Accounts ({users.length})</span>
            </button>

            <button
              onClick={() => { setActiveAdminTab('admins'); }}
              className={`w-full text-left font-sans font-bold text-xs px-4 py-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                activeAdminTab === 'admins' 
                  ? 'bg-primary text-white shadow-lg border border-primary-light/10 font-black' 
                  : 'hover:bg-white/5 text-zinc-300'
              }`}
            >
              <ShieldCheck size={16} className={activeAdminTab === 'admins' ? 'text-accent' : 'text-zinc-400'} />
              <span>Manage Admins ({admins.length})</span>
            </button>

            <button
              onClick={() => { setActiveAdminTab('inquiries'); }}
              className={`w-full text-left font-sans font-bold text-xs px-4 py-3.5 rounded-2xl cursor-pointer transition-all flex items-center gap-3 ${
                activeAdminTab === 'inquiries' 
                  ? 'bg-primary text-white shadow-lg border border-primary-light/10 font-black' 
                  : 'hover:bg-white/5 text-zinc-300'
              }`}
            >
              <MessageSquare size={16} className={activeAdminTab === 'inquiries' ? 'text-accent' : 'text-zinc-400'} />
              <span>Contact Inquiries ({inquiries.length})</span>
            </button>
          </div>

          {/* Quick Metrics Cards inside Sidebar */}
          <div className="pt-4 border-t border-white/5 space-y-3.5 rounded-2xl bg-white/5 p-4">
            <span className="text-[9px] text-[#A6C0B0] font-black uppercase tracking-wider font-mono block">
              Node Balance Info
            </span>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 block font-semibold">Total Disbursed Volume</span>
              <span className="text-sm font-extrabold text-white font-mono block">
                {new Intl.NumberFormat().format(totalDisbursed)} UGX
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar Footer block with logout */}
        <div className="border-t border-white/10 pt-6 space-y-4 font-sans">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm text-[#0F2015]">
              AD
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Audit Director</span>
              <span className="text-[10px] text-zinc-400 block font-mono">admin@kuganda.tech</span>
            </div>
          </div>

          <button
            onClick={() => {
              if (onAdminLogout) {
                onAdminLogout();
              } else {
                localStorage.setItem('kuganda_admin_logged', 'false');
                window.location.hash = '';
                window.location.reload();
              }
            }}
            className="w-full bg-red-600/15 hover:bg-red-600/25 text-red-400 border border-red-500/20 py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer text-center block"
          >
            Sign Out Node
          </button>
        </div>
      </aside>

      {/* Main Workspace (Right Pane content area) */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-w-7xl">
      
      {/* Title block */}
      <section className="bg-white border-2 border-border-earth p-6 rounded-[32px] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div className="space-y-1">
          <span className="bg-primary/10 text-primary text-[10px] font-black uppercase px-2.5 py-1 rounded-full font-mono tracking-wider">
            🔐 Administrator Control Desk
          </span>
          <h1 className="font-extrabold text-2xl md:text-3xl text-dark tracking-tight leading-none pt-1">
            {t.adminDashboard}
          </h1>
          <p className="text-xs text-muted-earth font-semibold">
            Evaluate smallholder applications, modify credit weights, audit field logs &amp; simulate MTN wallet cash discharges.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {activeAdminTab === 'farmers' && (
            <button
              onClick={() => setShowAddFarmer(true)}
              className="bg-primary hover:bg-primary-dark text-white font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <UserPlus size={15} />
              <span>Register Farmer (Override)</span>
            </button>
          )}

          {activeAdminTab === 'users' && (
            <button
              onClick={() => setShowAddUser(true)}
              className="bg-primary hover:bg-primary-dark text-white font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <UserPlus size={15} />
              <span>Register User Account</span>
            </button>
          )}

          {activeAdminTab === 'admins' && (
            <button
              onClick={() => setShowAddAdmin(true)}
              className="bg-primary hover:bg-primary-dark text-white font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <ShieldCheck size={15} />
              <span>Register Admin Node</span>
            </button>
          )}

          <button
            onClick={handleExportCSV}
            className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileSpreadsheet size={15} className="text-primary" />
            <span>{t.exportReports}</span>
          </button>
        </div>
      </section>

      {/* Notifications Alert banner */}
      {feedback && (
        <div className="p-4 bg-primary/10 border-2 border-primary text-primary text-xs font-black rounded-2xl text-center shadow-inner animate-pulse">
          {feedback}
        </div>
      )}

      {/* Primary KPI Stats Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-4 md:gap-6">
        
        <div className="bg-white border-2 border-border-earth rounded-[24px] p-5 shadow-sm flex items-center gap-4">
          <div className="bg-primary/10 p-3.5 text-primary rounded-2xl">
            <TrendingUp size={24} />
          </div>
          <div>
            <span className="text-[9px] text-muted-earth uppercase font-mono font-black tracking-wider block">Total Disbursed Volume</span>
            <p className="text-lg md:text-xl font-black text-dark mt-0.5">
              {new Intl.NumberFormat().format(totalDisbursed)} UGX
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-border-earth rounded-[24px] p-5 shadow-sm flex items-center gap-4">
          <div className="bg-primary/10 p-3.5 text-primary rounded-2xl">
            <Landmark size={24} />
          </div>
          <div>
            <span className="text-[9px] text-muted-earth uppercase font-mono font-black tracking-wider block">Total Paid Back</span>
            <p className="text-lg md:text-xl font-black text-primary mt-0.5">
              {new Intl.NumberFormat().format(totalRepaymentsReceived)} UGX
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-border-earth rounded-[24px] p-5 shadow-sm flex items-center gap-4">
          <div className="bg-primary/10 p-3.5 text-primary rounded-2xl">
            <Users size={24} />
          </div>
          <div>
            <span className="text-[9px] text-muted-earth uppercase font-mono font-black tracking-wider block">{t.activeFarmersLabel}</span>
            <p className="text-lg md:text-xl font-black text-dark mt-0.5">
              {farmers.length} Active Records
            </p>
          </div>
        </div>

        <div className="bg-white border-2 border-border-earth rounded-[24px] p-5 shadow-sm flex items-center gap-4">
          <div className="bg-primary/10 p-3.5 text-primary rounded-2xl">
            <Award size={24} />
          </div>
          <div>
            <span className="text-[9px] text-muted-earth uppercase font-mono font-black tracking-wider block">Co-Op Trust Rating</span>
            <p className="text-lg md:text-xl font-black text-primary mt-0.5 animate-pulse">
              {avgCreditScore} LVL-A
            </p>
          </div>
        </div>

      </section>

      {/* Workspaces are handled via left-side sidebar menu */}

      {/* ==================== WORKSPACE: LOANS TAB ==================== */}
      {activeAdminTab === 'loans' && (
        <div className="space-y-6">
          
          {/* Search/Filtering Toolbar */}
          <div className="bg-white border border-border-earth p-4 rounded-2xl flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
            <div className="relative w-full md:max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-earth">
                <Search size={15} />
              </span>
              <input
                type="text"
                value={loanSearch}
                onChange={(e) => setLoanSearch(e.target.value)}
                placeholder="Search by farmer name, crop, purpose..."
                className="w-full text-xs font-semibold h-10 pl-9 pr-4 bg-cream border border-border-earth rounded-xl focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex gap-1.5 w-full md:w-auto overflow-x-auto">
              {['All', 'Pending', 'Approved', 'Rejected', 'Paid'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    filterStatus === status 
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-cream text-dark hover:bg-cream-dark'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Master Loans Table mapping */}
          <div className="bg-white border-2 border-border-earth rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full border-collapse text-left text-xs md:text-sm">
                <thead>
                  <tr className="bg-cream border-b border-border-earth text-muted-earth font-black uppercase font-mono tracking-wider">
                    <th className="p-4">Farmer Info</th>
                    <th className="p-4">Agronomy Inputs</th>
                    <th className="p-4">Repayment Metrics</th>
                    <th className="p-4">Application Date</th>
                    <th className="p-4">Simulated Network Status</th>
                    <th className="p-4 text-center">Auditor Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-earth font-semibold">
                  {filteredLoans.length > 0 ? (
                    filteredLoans.map((l) => (
                      <tr key={l.id} className="hover:bg-cream/20 transition-colors">
                        <td className="p-4">
                          <span className="font-extrabold text-dark block text-xs md:text-sm">{l.farmerName}</span>
                          <span className="text-[10px] text-muted-earth font-mono block mt-0.5">{l.phoneNumber}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-dark block font-bold">{l.cropType}</span>
                          <span className="text-[10px] text-muted-earth block mt-0.5">{l.farmSize} Acres ({l.purpose})</span>
                        </td>
                        <td className="p-4">
                          <span className="font-extrabold text-primary block">{new Intl.NumberFormat().format(l.amountUgx)} UGX Principal</span>
                          <span className="text-[10px] text-amber-700 block mt-0.5">Repay: {new Intl.NumberFormat().format(l.repaymentAmountUgx)} UGX ({l.repaymentPeriodMonths}m due)</span>
                        </td>
                        <td className="p-4 font-mono text-xs">{l.appliedDate}</td>
                        <td className="p-4">
                          <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full ${
                            l.status === 'Approved' ? 'bg-primary/10 text-primary' : 
                            l.status === 'Rejected' ? 'bg-red-100 text-red-700' : 
                            l.status === 'Paid' ? 'bg-green-100 text-green-800 border border-green-300' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex justify-center items-center gap-1.5">
                            <button
                              onClick={() => {
                                setSelectedLoan(l);
                                setAdminMemo(savedMemos[l.id] || '');
                              }}
                              className="bg-cream hover:bg-cream-dark text-dark border border-border-earth p-2 rounded-xl transition-all cursor-pointer"
                              title="Audit Farmer Risks"
                            >
                              <Eye size={14} className="text-primary" />
                            </button>

                            {l.status === 'Pending' && (
                              <>
                                <button
                                  onClick={() => handleApprove(l.id)}
                                  className="bg-primary text-white hover:bg-primary-dark p-2 rounded-xl transition-all cursor-pointer shadow-sm"
                                  title="Approve &amp; Pay MTN Mobile Money"
                                >
                                  <Check size={14} />
                                </button>
                                <button
                                  onClick={() => handleReject(l.id)}
                                  className="bg-red-600 text-white hover:bg-red-700 p-2 rounded-xl transition-all cursor-pointer shadow-sm"
                                  title="Reject Application"
                                >
                                  <X size={14} />
                                </button>
                              </>
                            )}

                            {l.status === 'Approved' && (
                              <button
                                onClick={() => handleMarkAsPaid(l.id)}
                                className="bg-primary/20 text-primary hover:bg-primary text-hover:white font-black text-[10px] px-2.5 py-1.5 rounded-xl transition-all cursor-pointer"
                                title="Verifies final harvest loan payback"
                              >
                                Record Payback
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteLoan(l.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-xl transition-all cursor-pointer"
                              title="Purge Application Record"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-muted-earth font-bold">
                        No matching micro-credit applications logged on device.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ==================== WORKSPACE: FARMERS REGISTRY TAB ==================== */}
      {activeAdminTab === 'farmers' && (
        <div className="space-y-6">
          
          {/* Farmer Filters Toolbar */}
          <div className="bg-white border border-border-earth p-4 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-center shadow-sm animate-fade-in">
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-earth">
                <Search size={15} />
              </span>
              <input
                type="text"
                value={farmerSearch}
                onChange={(e) => setFarmerSearch(e.target.value)}
                placeholder="Search farmers name, district, National ID..."
                className="w-full text-xs font-semibold h-10 pl-9 pr-4 bg-cream border border-border-earth rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
            
            <span className="text-xs text-muted-earth font-bold font-mono">
              Displaying {filteredFarmers.length} of {farmers.length} Regional Smallholders
            </span>
          </div>

          {/* Farmers Bento/Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredFarmers.length > 0 ? (
              filteredFarmers.map((f) => {
                const matchedUser = users.find(u => u.id === f.userId);
                const farmerName = matchedUser ? matchedUser.name : 'Independent Smallholder';
                const farmerPhone = matchedUser ? matchedUser.phoneNumber : 'No Phone Number';
                
                // Score Category logic
                const isExcellent = f.creditScore >= 750;
                const isGood = f.creditScore >= 660 && f.creditScore < 750;
                const scoreBg = isExcellent ? 'text-primary' : isGood ? 'text-amber-600' : 'text-red-600';

                return (
                  <div key={f.id} className="bg-white border-2 border-border-earth p-6 rounded-[28px] shadow-sm space-y-4 flex flex-col justify-between hover:border-primary/40 transition-all">
                    <div className="space-y-3">
                      
                      {/* Card Title Details */}
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-extrabold text-sm text-dark">{farmerName}</h4>
                          <span className="text-[10px] text-muted-earth font-mono block">{farmerPhone}</span>
                        </div>
                        <span className="text-[9px] font-black uppercase bg-primary/15 text-primary px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {f.country}
                        </span>
                      </div>

                      <div className="border-t border-border-earth pt-3 space-y-2 text-xs">
                        <div className="flex justify-between font-bold">
                          <span className="text-muted-earth">Primary Crop:</span>
                          <span className="text-dark">{f.primaryCrop}</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span className="text-muted-earth">Acreage Managed:</span>
                          <span className="text-dark">{f.farmSizeAcres} Acres</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span className="text-muted-earth">Farming District:</span>
                          <span className="text-dark bg-cream/60 px-2 py-0.5 rounded">{f.district}</span>
                        </div>
                        <div className="flex justify-between font-bold leading-3 pt-1">
                          <span className="text-muted-earth">National Farmer ID:</span>
                          <span className="text-zinc-600 font-mono text-[10px]">{f.nationalId}</span>
                        </div>
                      </div>

                      {/* Display Score Indicator */}
                      <div className="bg-cream/40 p-3 rounded-2xl flex justify-between items-center">
                        <span className="text-[10px] text-muted-earth uppercase font-mono font-black">Score Index:</span>
                        <div className="flex items-center gap-1.5">
                          <span className={`font-black text-sm md:text-base ${scoreBg}`}>
                            {f.creditScore}
                          </span>
                          <span className="text-[9px] text-muted-earth uppercase font-mono font-bold">
                            ({isExcellent ? 'A-Tier' : isGood ? 'B-Tier' : 'C-Risk'})
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Action buttons on specific card */}
                    <div className="flex gap-2 pt-2 border-t border-dashed border-border-earth">
                      <button
                        onClick={() => {
                          setEditingFarmer(f);
                          setTempScore(f.creditScore);
                        }}
                        className="bg-cream hover:bg-cream-dark text-dark text-[10px] font-black uppercase px-3 py-2 rounded-xl flex items-center justify-center gap-1 cursor-pointer flex-1"
                      >
                        <Edit2 size={11} className="text-primary" />
                        <span>Adjust Score</span>
                      </button>

                      <button
                        onClick={() => handleDeleteFarmer(f.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition-colors cursor-pointer"
                        title="Remove Farmer Profile"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full bg-white p-8 text-center rounded-3xl border border-border-earth font-bold text-muted-earth">
                No matched agriculture farmers found in the database directory.
              </div>
            )}
          </div>

        </div>
      )}

      {/* ==================== WORKSPACE: COMMUNICATIONS INQUIRIES TAB ==================== */}
      {activeAdminTab === 'inquiries' && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="bg-white border border-border-earth p-5 rounded-[24px] shadow-sm space-y-3">
            <h3 className="font-extrabold text-lg text-dark flex items-center gap-2">
              <MessageSquare size={20} className="text-primary" />
              <span>Cooperative District Submissions</span>
            </h3>
            <p className="text-xs text-muted-earth">
              Messages logged directly from our integrated "Contact Support" module. Field administrators are expected to audit crops and coordinate localized physical representation visits soon.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {inquiries.length > 0 ? (
              inquiries.map((inq) => {
                const isPending = inq.status !== 'Resolved';
                return (
                  <div key={inq.id} className="bg-white border-2 border-border-earth rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-primary/30 transition-all">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-sm text-dark">{inq.name}</span>
                        <span className="text-xs font-mono font-bold text-muted-earth bg-cream px-2 py-0.5 rounded">{inq.phone}</span>
                        <span className="text-[10px] text-primary font-bold bg-primary/10 px-2.5 py-0.5 rounded-full">{inq.coopName}</span>
                        <span className="text-[9px] text-muted-earth font-mono">{new Date(inq.createdAt).toLocaleString()}</span>
                      </div>

                      <p className="text-xs text-zinc-700 bg-cream/20 p-3 rounded-xl border border-border-earth italic leading-relaxed">
                        "{inq.message}"
                      </p>

                      <div className="flex items-center gap-2 text-[10px] font-bold text-muted-earth">
                        <span>📍 Regional Zone:</span>
                        <span className="text-dark font-black">{inq.district}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 w-full md:w-auto flex-shrink-0 justify-end">
                      {isPending ? (
                        <button
                          onClick={() => handleResolveInquiry(inq.id)}
                          className="bg-primary text-white hover:bg-primary-dark font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1 shadow-sm cursor-pointer transition-colors"
                        >
                          <Check size={13} />
                          <span>Mark as Contacted</span>
                        </button>
                      ) : (
                        <span className="bg-green-150 border border-green-200 text-green-800 text-[10px] uppercase font-mono font-black px-3 py-1 bg-green-50 rounded-full flex items-center gap-1">
                          <ShieldCheck size={12} />
                          <span>Resolved</span>
                        </span>
                      )}

                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="bg-red-50 text-red-600 hover:bg-red-100 p-2.5 rounded-xl cursor-pointer transition-colors"
                        title="Delete inquiry record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white border border-border-earth p-12 text-center rounded-3xl font-bold text-muted-earth">
                No localized farming inquiries submitted yet. Go to the "Contact Us" tab to log testing entries.
              </div>
            )}
          </div>

        </div>
      )}

      {/* ==================== WORKSPACE: USER ACCOUNTS TAB ==================== */}
      {activeAdminTab === 'users' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="bg-white border border-border-earth p-5 rounded-[24px] shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-dark flex items-center gap-2">
                <Users size={20} className="text-primary" />
                <span>Standard User Accounts Registry</span>
              </h3>
              <p className="text-xs text-muted-earth">
                Manage registered farmer profiles and regional representatives. Users must have a system user account synced to apply for credits.
              </p>
            </div>
            <div className="relative w-full md:w-72">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                <Search size={15} />
              </span>
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
                className="w-full bg-cream/10 border-2 border-border-earth rounded-2xl py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:border-primary text-dark"
              />
            </div>
          </div>

          <div className="bg-white border-2 border-border-earth rounded-[32px] overflow-hidden shadow-sm">
            <div className="overflow-x-auto min-w-full">
              <table className="min-w-full divide-y divide-border-earth/40 text-left">
                <thead className="bg-[#0F2015]/5">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">User Details</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">Phone number</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">system role</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">language preference</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider text-right">cooperative actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-earth/30">
                  {users
                    .filter(u => u.name.toLowerCase().includes(userSearchTerm.toLowerCase()) || u.phoneNumber.includes(userSearchTerm))
                    .map((usr) => (
                      <tr key={usr.id} className="hover:bg-cream/10 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                              {usr.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <span className="font-serif font-black text-sm text-dark block leading-none">{usr.name}</span>
                              <span className="text-[10px] text-muted-earth font-mono block mt-1">ID: {usr.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs font-mono font-bold text-dark">{usr.phoneNumber}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2.5 py-1 text-[10px] uppercase font-mono font-black rounded-full ${
                            usr.role === 'admin' 
                              ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                              : 'bg-primary/10 text-primary border border-primary/20'
                          }`}>
                            {usr.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs font-bold text-zinc-500 uppercase">{usr.language}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right font-sans">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => setEditingUser(usr)}
                              className="bg-cream hover:bg-cream-dark text-dark border border-border-earth p-2 rounded-xl transition-all cursor-pointer"
                              title="Edit user details"
                            >
                              <Edit2 size={13} />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(usr.id)}
                              className="bg-red-50 text-red-600 hover:bg-red-100 p-2 rounded-xl transition-all cursor-pointer"
                              title="Delete user account"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  {users.filter(u => u.name.toLowerCase().includes(userSearchTerm.toLowerCase()) || u.phoneNumber.includes(userSearchTerm)).length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center font-bold text-muted-earth text-sm">
                        No matched standard system user accounts found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== WORKSPACE: MANAGE ADMINS TAB ==================== */}
      {activeAdminTab === 'admins' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="bg-white border border-border-earth p-5 rounded-[24px] shadow-sm space-y-2">
            <h3 className="font-extrabold text-lg text-dark flex items-center gap-2">
              <ShieldCheck size={20} className="text-primary" />
              <span>Cooperative Node Administrators Matrix</span>
            </h3>
            <p className="text-xs text-muted-earth">
              Authorized personnel who evaluate farmer applications, manage credit score limits, and administer payouts. You can configure multiple roles and toggle their active state instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white border-2 border-border-earth rounded-[32px] overflow-hidden shadow-sm">
              <div className="p-5 border-b border-border-earth/40 bg-[#0F2015]/5">
                <span className="text-xs font-mono font-extrabold text-[#0F2015] uppercase tracking-wider">Active Administrative Nodes</span>
              </div>
              <div className="overflow-x-auto min-w-full">
                <table className="min-w-full divide-y divide-border-earth/40 text-left">
                  <thead>
                    <tr className="bg-cream/10">
                      <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">Admin Name</th>
                      <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">Username</th>
                      <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">Access key</th>
                      <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider">state</th>
                      <th className="px-6 py-4 text-[10px] font-mono font-extrabold uppercase text-muted-earth tracking-wider text-right">actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-earth/30">
                    {admins.map((adm) => (
                      <tr key={adm.id} className="hover:bg-cream/10 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-serif font-black text-sm text-dark block leading-none">{adm.name}</span>
                          <span className="text-[9px] text-muted-earth font-mono block mt-1">ID: {adm.id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs font-mono font-extrabold bg-cream px-2 py-1 rounded text-dark">{adm.username}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs font-mono text-zinc-400">••••••••</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleToggleAdminStatus(adm.id)}
                            className={`px-3 py-1 text-[10px] uppercase font-mono font-black rounded-full cursor-pointer transition-all border ${
                              adm.isActive 
                                ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                                : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                            }`}
                            title="Click to toggle node state"
                          >
                            {adm.isActive ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => setEditingAdmin({ ...adm })}
                              className="bg-cream hover:bg-cream-dark text-dark border border-border-earth p-2 rounded-xl transition-all cursor-pointer"
                              title="Edit user details & passkey"
                            >
                              <Edit2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Registration widget form */}
            <div className="bg-white border-2 border-border-earth rounded-[32px] p-6 shadow-sm h-fit">
              <h4 className="font-serif font-black text-lg text-dark tracking-tight mb-4">Fast Admin Provisioning</h4>
              <form onSubmit={handleAddAdminSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-muted-earth uppercase tracking-wider">Control Name</label>
                  <input
                    type="text"
                    required
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="e.g. Audit Lead Nakato"
                    className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-muted-earth uppercase tracking-wider">Username</label>
                  <input
                    type="text"
                    required
                    value={newAdminUsername}
                    onChange={(e) => setNewAdminUsername(e.target.value)}
                    placeholder="e.g. nakato_lead"
                    className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-muted-earth uppercase tracking-wider">Access Pass Key</label>
                  <input
                    type="password"
                    required
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="adminStatusCheck"
                    checked={newAdminIsActive}
                    onChange={(e) => setNewAdminIsActive(e.target.checked)}
                    className="rounded border-border-earth text-primary focus:ring-primary focus:border-primary focus:outline-none"
                  />
                  <label htmlFor="adminStatusCheck" className="text-xs font-bold text-dark cursor-pointer select-none">
                    Provision in Active state
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full h-11 bg-primary hover:bg-[#1B6B3A]/95 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md transition-all active:scale-[0.98] mt-2 block text-center"
                >
                  Authorize Admin Node
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ==================== DIALOG/MODALS: ADMIN AND USER MODIFICATION CONTROLLERS ==================== */}
      
      {/* Edit Admin overlay */}
      {editingAdmin && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-md w-full rounded-[35px] shadow-2xl p-6 relative flex flex-col gap-5 animate-fade-in font-sans">
            <div className="flex justify-between items-start">
              <h3 className="font-serif font-black text-xl text-dark tracking-tight">Configure Admin Node</h3>
              <button onClick={() => setEditingAdmin(null)} className="p-1 text-zinc-400 hover:text-dark transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleUpdateAdminSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Display Name</label>
                <input
                  type="text"
                  required
                  value={editingAdmin.name}
                  onChange={(e) => setEditingAdmin({ ...editingAdmin, name: e.target.value })}
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Username</label>
                <input
                  type="text"
                  required
                  value={editingAdmin.username}
                  onChange={(e) => setEditingAdmin({ ...editingAdmin, username: e.target.value })}
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Access Pass Key</label>
                <input
                  type="password"
                  required
                  value={editingAdmin.password}
                  onChange={(e) => setEditingAdmin({ ...editingAdmin, password: e.target.value })}
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="editAdminActiveState"
                  checked={editingAdmin.isActive}
                  onChange={(e) => setEditingAdmin({ ...editingAdmin, isActive: e.target.checked })}
                  className="rounded border-border-earth text-primary focus:ring-primary focus:border-primary"
                />
                <label htmlFor="editAdminActiveState" className="text-xs font-bold text-dark cursor-pointer select-none">
                  Administrative Node is Active
                </label>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-primary hover:bg-[#1B6B3A]/95 text-white font-black text-xs h-11 rounded-xl flex-1 shadow-md cursor-pointer text-center">
                  Save Access Changes
                </button>
                <button type="button" onClick={() => setEditingAdmin(null)} className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs h-11 rounded-xl flex-1 cursor-pointer text-center">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Standard User account overlay */}
      {editingUser && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-md w-full rounded-[35px] shadow-2xl p-6 relative flex flex-col gap-5 animate-fade-in font-sans">
            <div className="flex justify-between items-start">
              <h3 className="font-serif font-black text-xl text-dark tracking-tight">Modify System User account</h3>
              <button onClick={() => setEditingUser(null)} className="p-1 text-zinc-400 hover:text-dark transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleUpdateUserSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Phone number</label>
                <input
                  type="text"
                  required
                  value={editingUser.phoneNumber}
                  onChange={(e) => setEditingUser({ ...editingUser, phoneNumber: e.target.value })}
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">System Role</label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as any })}
                  className="w-full h-11 px-2.5 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                >
                  <option value="farmer">Farmer Account Profile</option>
                  <option value="admin">Cluster Administrator</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Language Preference</label>
                <select
                  value={editingUser.language}
                  onChange={(e) => setEditingUser({ ...editingUser, language: e.target.value as any })}
                  className="w-full h-11 px-2.5 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                >
                  <option value="en">English (EN)</option>
                  <option value="sw">Kiswahili (SW)</option>
                  <option value="lg">Luganda (LG)</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-primary hover:bg-[#1B6B3A]/95 text-white font-black text-xs h-11 rounded-xl flex-1 shadow-md cursor-pointer text-center">
                  Save User Changes
                </button>
                <button type="button" onClick={() => setEditingUser(null)} className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs h-11 rounded-xl flex-1 cursor-pointer text-center">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual User Insertion layout */}
      {showAddUser && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-sm w-full rounded-[35px] shadow-2xl p-6 relative flex flex-col gap-5 animate-fade-in font-sans">
            <div className="flex justify-between items-start">
              <h3 className="font-serif font-black text-xl text-dark tracking-tight">Register New User Account</h3>
              <button onClick={() => setShowAddUser(false)} className="p-1 text-zinc-400 hover:text-dark transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddUserSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. John Ssenyonga"
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Phone number</label>
                <input
                  type="text"
                  required
                  value={newUserPhone}
                  onChange={(e) => setNewUserPhone(e.target.value)}
                  placeholder="e.g. 0772000111"
                  className="w-full h-11 px-3 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">System Role</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as any)}
                  className="w-full h-11 px-2.5 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                >
                  <option value="farmer">Farmer (Creates Auto-Farmer Registry Entry)</option>
                  <option value="admin">Administrator Channel</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-muted-earth uppercase block tracking-wider">Language Preference</label>
                <select
                  value={newUserLang}
                  onChange={(e) => setNewUserLang(e.target.value as any)}
                  className="w-full h-11 px-2.5 bg-cream/30 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                >
                  <option value="en">English (EN)</option>
                  <option value="sw">Kiswahili (SW)</option>
                  <option value="lg">Luganda (LG)</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-black text-xs h-11 rounded-xl flex-1 shadow-md cursor-pointer text-center">
                  Deploy User Account
                </button>
                <button type="button" onClick={() => setShowAddUser(false)} className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs h-11 rounded-xl flex-1 cursor-pointer text-center">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fast manual Admin dialog backup block corresponding to top header actions trigger */}
      {showAddAdmin && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-sm w-full rounded-[35px] shadow-2xl p-6 relative flex flex-col gap-5 animate-fade-in font-sans">
            <div className="flex justify-between items-start">
              <h3 className="font-serif font-black text-xl text-dark tracking-tight">Register Admin Node</h3>
              <button onClick={() => setShowAddAdmin(false)} className="p-1 text-zinc-400 hover:text-dark transition-colors cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleAddAdminSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-[#0F2015] uppercase tracking-wider block">Administrator Name</label>
                <input
                  type="text"
                  required
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="e.g. Audit Lead Nakato"
                  className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-[#0F2015] uppercase tracking-wider block">Username</label>
                <input
                  type="text"
                  required
                  value={newAdminUsername}
                  onChange={(e) => setNewAdminUsername(e.target.value)}
                  placeholder="e.g. nakato_lead"
                  className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-[#0F2015] uppercase tracking-wider block">Access Pass Key</label>
                <input
                  type="password"
                  required
                  value={newAdminPassword}
                  onChange={(e) => setNewAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-3 bg-cream/25 border-2 border-border-earth rounded-xl text-xs font-semibold focus:outline-none focus:border-primary text-dark font-mono"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="headerAdminStatusCheck"
                  checked={newAdminIsActive}
                  onChange={(e) => setNewAdminIsActive(e.target.checked)}
                  className="rounded border-border-earth text-primary focus:ring-primary focus:border-primary focus:outline-none"
                />
                <label htmlFor="headerAdminStatusCheck" className="text-xs font-bold text-dark cursor-pointer select-none">
                  Provision in Active state
                </label>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-black text-xs h-11 rounded-xl flex-1 shadow-md cursor-pointer text-center">
                  Authorize Node
                </button>
                <button type="button" onClick={() => setShowAddAdmin(false)} className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs h-11 rounded-xl flex-1 cursor-pointer text-center">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== DIALOG/MODAL: DETAILED RISK AUDITOR ==================== */}
      {selectedLoan && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-2xl w-full rounded-[35px] shadow-2xl p-6 relative overflow-hidden flex flex-col gap-6 max-h-[90vh] overflow-y-auto animate-fade-in custom-scrollbar">
            
            {/* Modal header */}
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-primary/10 text-primary text-[10px] uppercase font-mono font-black px-2.5 py-1 rounded-full">
                  Farming Risk &amp; Field Overlay Auditor
                </span>
                <h3 className="font-extrabold text-xl text-dark tracking-tight leading-none pt-2">
                  Evaluation: {selectedLoan.farmerName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLoan(null)}
                className="p-1 text-zinc-400 hover:text-dark transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Simulated Agronomy risk diagnostics */}
            <div className="space-y-4">
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-cream/40 p-4 rounded-2xl border border-border-earth">
                <div>
                  <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">FARM SIZE</span>
                  <span className="text-xs font-black text-dark">{selectedLoan.farmSize} Acres</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">CROP TYPE</span>
                  <span className="text-xs font-black text-dark">{selectedLoan.cropType}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">PURPOSE</span>
                  <span className="text-xs font-black text-dark">{selectedLoan.purpose}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted-earth uppercase font-mono font-bold block">CREDIT SCORE</span>
                  <span className="text-xs font-black text-primary">720 Lvl-A</span>
                </div>
              </div>

              {/* District risk rating */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs text-dark select-none">Satellite Agronomy Overview</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-white border border-border-earth rounded-xl flex items-center gap-2">
                    <Thermometer size={16} className="text-amber-500" />
                    <div>
                      <span className="text-[9px] text-muted-earth block">MICRO-TEMP</span>
                      <span className="text-xs font-extrabold text-dark block leading-none">28.4°C (Normal)</span>
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-border-earth rounded-xl flex items-center gap-2">
                    <Droplet size={16} className="text-blue-500" />
                    <div>
                      <span className="text-[9px] text-muted-earth block">SOIL MOISTURE</span>
                      <span className="text-xs font-extrabold text-dark block leading-none">42.1% (Optimal)</span>
                    </div>
                  </div>

                  <div className="p-3 bg-white border border-border-earth rounded-xl flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    <div>
                      <span className="text-[9px] text-muted-earth block">GPS SEEDING ZONE</span>
                      <span className="text-xs font-extrabold text-mono text-zinc-600 block leading-none">0.439° N, 33.203° E</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Administrative Memo Note Field */}
              <div className="space-y-1">
                <label className="text-xs font-black text-dark block select-none">Administrative Notes (Persisted to device)</label>
                <textarea
                  value={adminMemo}
                  onChange={(e) => setAdminMemo(e.target.value)}
                  placeholder="Record risk factors, soil composition exceptions, or custom verification statuses..."
                  className="w-full text-xs font-semibold p-3 bg-cream/30 border border-border-earth rounded-xl resize-none focus:border-primary focus:outline-none"
                  rows={3}
                />
                
                <div className="flex justify-between items-center pt-1 md:items-start">
                  <span className="text-[10px] text-muted-earth italic">Memos are saved instantly to security cache.</span>
                  <button
                    onClick={() => handleSaveMemo(selectedLoan.id)}
                    className="bg-cream hover:bg-zinc-200 border border-border-earth text-dark text-[10px] px-3 py-1.5 rounded-lg font-bold transition-all"
                  >
                    Save Memo Note
                  </button>
                </div>
              </div>

            </div>

            {/* Modal footer controls */}
            <div className="flex flex-col sm:flex-row gap-2 border-t border-dashed border-border-earth pt-4 justify-between items-center">
              
              <div className="text-left">
                <span className="text-[10px] text-muted-earth block">Disbursal Target Wallet:</span>
                <span className="text-xs font-black text-dark block">{selectedLoan.phoneNumber} (Direct Disburse Ready)</span>
              </div>

              <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                {selectedLoan.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(selectedLoan.id)}
                      className="bg-primary text-white hover:bg-primary-dark font-black text-xs px-4 py-2.5 rounded-xl shadow-md cursor-pointer flex-1 text-center"
                    >
                      Approve &amp; Trigger MM Disbursals
                    </button>
                    <button
                      onClick={() => handleReject(selectedLoan.id)}
                      className="bg-red-600 text-white hover:bg-red-700 font-black text-xs px-4 py-2.5 rounded-xl shadow-md cursor-pointer flex-1 text-center"
                    >
                      Reject Application
                    </button>
                  </>
                )}

                {selectedLoan.status === 'Approved' && (
                  <button
                    onClick={() => handleMarkAsPaid(selectedLoan.id)}
                    className="bg-primary text-white hover:bg-primary-dark font-black text-xs px-5 py-2.5 rounded-xl shadow-md cursor-pointer w-full text-center"
                  >
                    Mark as Paid (Manually verified payback)
                  </button>
                )}

                <button
                  onClick={() => setSelectedLoan(null)}
                  className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer flex-1 text-center"
                >
                  Close Evaluator
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ==================== MODAL: ADJUST FARMER CREDIT SCORE ==================== */}
      {editingFarmer && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-sm w-full rounded-[30px] p-6 shadow-2xl space-y-4 animate-fade-in">
            <div className="flex justify-between items-center">
              <h4 className="font-serif font-extrabold text-base text-dark">
                Adjust Credit score
              </h4>
              <button onClick={() => setEditingFarmer(null)} className="text-zinc-400 hover:text-dark">
                <X size={18} />
              </button>
            </div>
            
            <p className="text-xs text-muted-earth">
              Manually modifying the scoring baseline changes the interest percentage rates offered on their next credit request.
            </p>

            <form onSubmit={handleUpdateCreditScore} className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-extrabold">
                  <span className="text-muted-earth">New Target Level:</span>
                  <span className="text-primary">{tempScore} Index</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="850"
                  value={tempScore}
                  onChange={(e) => setTempScore(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-cream rounded"
                />
                <div className="flex justify-between text-[9px] text-muted-earth uppercase font-mono">
                  <span>300 (High Risk)</span>
                  <span>850 (Tier A-Elite)</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="bg-primary text-white hover:bg-primary-dark text-xs font-black py-2.5 rounded-xl flex-1 shadow cursor-pointer text-center"
                >
                  Savebaselines
                </button>
                <button
                  type="button"
                  onClick={() => setEditingFarmer(null)}
                  className="bg-cream hover:bg-cream-dark text-dark text-xs font-black py-2.5 rounded-xl flex-1 border border-border-earth cursor-pointer text-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== DIALOG/MODAL: ADMIN FARMER REGISTRATION OVERRIDE ==================== */}
      {showAddFarmer && (
        <div className="fixed inset-0 bg-dark/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white border-2 border-border-earth max-w-md w-full rounded-[35px] p-6 shadow-2xl space-y-5 animate-fade-in">
            <div>
              <span className="bg-primary/10 text-primary text-[10px] font-mono font-black uppercase px-2.5 py-1 rounded-full text-center">
                System Registration Bypass
              </span>
              <h4 className="font-extrabold text-lg text-dark tracking-tight leading-none pt-2">
                Register New Smallholder Group
              </h4>
            </div>

            <form onSubmit={handleAddFarmerAdmin} className="space-y-4">
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-dark">Full Legal Name</label>
                  <input
                    type="text"
                    value={newFarmerName}
                    onChange={(e) => setNewFarmerName(e.target.value)}
                    placeholder="e.g. Juliet Namukasa"
                    className="w-full h-11 px-3 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-dark">Mobile Handset Phone Number</label>
                  <input
                    type="tel"
                    value={newFarmerPhone}
                    onChange={(e) => setNewFarmerPhone(e.target.value)}
                    placeholder="e.g. 0772111222"
                    className="w-full h-11 px-3 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-dark">Primary Crop</label>
                    <select
                      value={newFarmerCrop}
                      onChange={(e) => setNewFarmerCrop(e.target.value)}
                      className="w-full h-11 px-2.5 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                    >
                      <option value="Coffee">☕ Coffee Produce</option>
                      <option value="Maize">🌽 Maize Grains</option>
                      <option value="Potato">🥔 Irish Potatoes</option>
                      <option value="Tea">🌿 Tea Leaves</option>
                      <option value="Bananas">🍌 Matooke / Bananas</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-dark">Farm Acreage</label>
                    <input
                      type="number"
                      value={newFarmerAcreage}
                      onChange={(e) => setNewFarmerAcreage(Number(e.target.value))}
                      className="w-full h-11 px-3 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-dark">District Location</label>
                    <input
                      type="text"
                      value={newFarmerDistrict}
                      onChange={(e) => setNewFarmerDistrict(e.target.value)}
                      placeholder="e.g. Jinja, Nakuru"
                      className="w-full h-11 px-3 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-dark">Primary Country</label>
                    <select
                      value={newFarmerCountry}
                      onChange={(e) => setNewFarmerCountry(e.target.value as any)}
                      className="w-full h-11 px-2.5 bg-cream/40 border border-border-earth rounded-xl text-xs font-semibold focus:border-primary focus:outline-none"
                    >
                      <option value="Uganda">Uganda 🇺🇬</option>
                      <option value="Kenya">Kenya 🇰🇪</option>
                      <option value="Rwanda">Rwanda 🇷🇼</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="bg-primary text-white hover:bg-primary-dark font-black text-xs h-11 rounded-xl flex-1 shadow-md cursor-pointer text-center"
                >
                  Confirm Registration Bypass
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddFarmer(false)}
                  className="bg-cream hover:bg-cream-dark text-dark border border-border-earth font-black text-xs h-11 rounded-xl flex-1 cursor-pointer text-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== DIALOG/MODAL: PREMIUM SAFE ACTION CONFIRMATION ==================== */}
      {pendingConfirm && (
        <div className="fixed inset-0 bg-dark/75 backdrop-blur-md flex justify-center items-center z-[100] p-4 animate-fade-in">
          <div className="bg-white border-2 border-border-earth max-w-md w-full rounded-[36px] overflow-hidden shadow-2xl p-6 relative flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div className={`p-3.5 rounded-2xl flex-shrink-0 ${
                pendingConfirm.theme === 'green' ? 'bg-green-100 text-green-700' :
                pendingConfirm.theme === 'red' ? 'bg-red-100 text-red-700' :
                pendingConfirm.theme === 'amber' ? 'bg-amber-100 text-amber-700' :
                'bg-primary/25 text-primary'
              }`}>
                {pendingConfirm.theme === 'green' && <Check size={28} className="animate-pulse" />}
                {pendingConfirm.theme === 'red' && <ShieldAlert size={28} />}
                {pendingConfirm.theme === 'amber' && <Landmark size={28} />}
                {pendingConfirm.theme === 'primary' && <Briefcase size={28} />}
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="font-serif font-black text-lg text-dark tracking-tight leading-none">
                  {pendingConfirm.title}
                </h4>
                <p className="text-xs text-muted-earth font-medium leading-relaxed">
                  {pendingConfirm.description}
                </p>
              </div>
            </div>

            {/* Structured Affected Variables List */}
            <div className="bg-cream/50 border border-border-earth rounded-[20px] p-4 space-y-2 text-xs font-semibold">
              <span className="text-[9px] text-muted-earth uppercase font-mono tracking-wider block border-b border-border-earth/40 pb-1.5 font-bold">
                Affected Record Diagnostics
              </span>
              <div className="space-y-2 py-0.5">
                {pendingConfirm.detailsList.map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-4">
                    <span className="text-muted-earth">{item.label}:</span>
                    <span className="text-dark font-extrabold text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[10px] text-muted-earth font-bold text-center italic">
              🔐 Authorizing with administrative security privileges (Admin Session ID: ADM-2026-ACTIVE)
            </p>

            {/* Action Buttons */}
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleExecuteAction}
                className={`text-white text-xs font-black py-3 px-4 rounded-xl flex-1 shadow-md cursor-pointer text-center whitespace-nowrap transition-all ${
                  pendingConfirm.theme === 'green' ? 'bg-primary hover:bg-primary-dark' :
                  pendingConfirm.theme === 'red' ? 'bg-red-600 hover:bg-red-700' :
                  pendingConfirm.theme === 'amber' ? 'bg-amber-600 hover:bg-amber-700' :
                  'bg-primary hover:bg-primary-dark'
                }`}
              >
                Yes, Confirm Action
              </button>
              
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="bg-cream hover:bg-cream-dark border border-border-earth text-dark text-xs font-black py-3 px-4 rounded-xl flex-1 cursor-pointer text-center"
              >
                Go Back / Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      </main>
    </div>
  );
}
