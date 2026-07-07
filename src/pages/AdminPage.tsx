import React, { useState } from 'react';
import {
  BarChart3, Shield, Users, Bus, FileText, Settings,
  AlertTriangle, CheckCircle2, XCircle, Plus, Search,
  TrendingUp, Wallet, Activity, MapPin, Send, Trash2,
  Check, Power, RefreshCw
} from 'lucide-react';
import type { Page } from '../components/layout/Navbar';

interface AdminPageProps {
  onNavigate: (page: Page) => void;
}

interface Operator {
  id: string;
  name: string;
  type: 'Government' | 'Private';
  category: 'Train' | 'Bus' | 'Cab' | 'Metro' | 'Flight';
  vehiclesCount: number;
  status: 'Active' | 'Maintenance';
  reliability: number;
}

interface Vehicle {
  id: string;
  name: string;
  type: 'Train' | 'Bus' | 'Cab' | 'Metro';
  route: string;
  capacity: number;
  availableSeats: number;
  status: 'On Schedule' | 'Delayed' | 'Maintenance';
  speed: number;
}

interface RefundRequest {
  id: string;
  passengerName: string;
  route: string;
  amount: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
}

export default function AdminPage({ onNavigate }: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'operators' | 'inventory' | 'refunds' | 'alerts'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  // States for Operator Management
  const [operators, setOperators] = useState<Operator[]>([
    { id: '1', name: 'Indian Railways (IRCTC)', type: 'Government', category: 'Train', vehiclesCount: 145, status: 'Active', reliability: 96 },
    { id: '2', name: 'MSRTC Shivneri', type: 'Government', category: 'Bus', vehiclesCount: 88, status: 'Active', reliability: 94 },
    { id: '3', name: 'Orange Travels', type: 'Private', category: 'Bus', vehiclesCount: 42, status: 'Active', reliability: 91 },
    { id: '4', name: 'Ola Cabs', type: 'Private', category: 'Cab', vehiclesCount: 120, status: 'Active', reliability: 89 },
    { id: '5', name: 'Uber Auto', type: 'Private', category: 'Cab', vehiclesCount: 95, status: 'Active', reliability: 87 },
    { id: '6', name: 'Pune Metro Rail', type: 'Government', category: 'Metro', vehiclesCount: 12, status: 'Active', reliability: 99 },
  ]);

  const [newOpName, setNewOpName] = useState('');
  const [newOpType, setNewOpType] = useState<'Government' | 'Private'>('Private');
  const [newOpCategory, setNewOpCategory] = useState<'Train' | 'Bus' | 'Cab' | 'Metro' | 'Flight'>('Bus');
  const [showAddOpForm, setShowAddOpForm] = useState(false);

  // States for Vehicle Inventory
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 'V101', name: 'Shatabdi Express (12020)', type: 'Train', route: 'Pune ➔ Mumbai', capacity: 720, availableSeats: 48, status: 'On Schedule', speed: 110 },
    { id: 'V102', name: 'Shivneri AC Sleeper (MH-12-Q-4452)', type: 'Bus', route: 'Kolhapur ➔ Pune', capacity: 45, availableSeats: 19, status: 'On Schedule', speed: 65 },
    { id: 'V103', name: 'Ola Intercity Prime', type: 'Cab', route: 'Pune ➔ Lonavala', capacity: 4, availableSeats: 1, status: 'On Schedule', speed: 80 },
    { id: 'V104', name: 'Neeta Travels Volvo', type: 'Bus', route: 'Mumbai ➔ Goa', capacity: 40, availableSeats: 0, status: 'Delayed', speed: 50 },
    { id: 'V105', name: 'Deccan Queen Express', type: 'Train', route: 'Mumbai ➔ Pune', capacity: 680, availableSeats: 112, status: 'Maintenance', speed: 0 },
  ]);

  // States for Refunds Queue
  const [refunds, setRefunds] = useState<RefundRequest[]>([
    { id: 'REF-8041', passengerName: 'Amit Verma', route: 'Pune ➔ Mumbai (Shatabdi)', amount: 615, reason: 'Missed train due to connecting bus delay', status: 'Pending', date: '2026-07-06' },
    { id: 'REF-8042', passengerName: 'Sneha Patil', route: 'Kolhapur ➔ SGU Bus', amount: 35, reason: 'Accidental double reservation payment', status: 'Pending', date: '2026-07-07' },
    { id: 'REF-8043', passengerName: 'Vikram Singh', route: 'Mumbai ➔ Goa (Neeta Travels)', amount: 1250, reason: 'Bus was delayed by over 3 hours', status: 'Pending', date: '2026-07-07' },
    { id: 'REF-8044', passengerName: 'Rohit Kadam', route: 'Pune Airport ➔ Shivajinagar', amount: 480, reason: 'Cab driver cancelled booking but money debited', status: 'Approved', date: '2026-07-05' },
  ]);

  // States for Alerts Broadcast
  const [alertText, setAlertText] = useState('');
  const [alertSeverity, setAlertSeverity] = useState<'info' | 'warning' | 'critical'>('warning');
  const [activeAlerts, setActiveAlerts] = useState([
    { id: 1, text: 'Heavy rainfall alert: Expect delays on Pune-Mumbai Expressway routes.', severity: 'warning', date: 'Just now' },
    { id: 2, text: 'Central Railway Maintenance: Track updates between Lonavala and Karjat on July 9th.', severity: 'info', date: '2 hours ago' },
  ]);

  // Trigger temporary notification toast
  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Handlers
  const handleAddOperator = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOpName.trim()) return;

    const newOp: Operator = {
      id: String(operators.length + 1),
      name: newOpName,
      type: newOpType,
      category: newOpCategory,
      vehiclesCount: 0,
      status: 'Active',
      reliability: 95,
    };

    setOperators([...operators, newOp]);
    setNewOpName('');
    setShowAddOpForm(false);
    triggerToast(`Operator "${newOp.name}" added successfully.`);
  };

  const toggleOperatorStatus = (id: string) => {
    setOperators(operators.map(op => {
      if (op.id === id) {
        const nextStatus = op.status === 'Active' ? 'Maintenance' : 'Active';
        triggerToast(`Operator "${op.name}" set to ${nextStatus}.`);
        return { ...op, status: nextStatus };
      }
      return op;
    }));
  };

  const deleteOperator = (id: string) => {
    const op = operators.find(o => o.id === id);
    setOperators(operators.filter(o => o.id !== id));
    if (op) triggerToast(`Operator "${op.name}" removed.`);
  };

  const handleRefundAction = (id: string, action: 'Approved' | 'Rejected') => {
    setRefunds(refunds.map(ref => {
      if (ref.id === id) {
        return { ...ref, status: action };
      }
      return ref;
    }));
    triggerToast(`Refund request ${id} has been ${action.toLowerCase()}.`);
  };

  const handleDispatchAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertText.trim()) return;

    const newAlert = {
      id: Date.now(),
      text: alertText,
      severity: alertSeverity,
      date: 'Just now'
    };

    setActiveAlerts([newAlert, ...activeAlerts]);
    setAlertText('');
    triggerToast('Emergency alert broadcasted to all passengers.');
  };

  const handleToggleVehicleStatus = (id: string) => {
    setVehicles(vehicles.map(v => {
      if (v.id === id) {
        let nextStatus: Vehicle['status'] = 'On Schedule';
        if (v.status === 'On Schedule') nextStatus = 'Delayed';
        else if (v.status === 'Delayed') nextStatus = 'Maintenance';
        else nextStatus = 'On Schedule';

        triggerToast(`Vehicle ${v.id} status updated to ${nextStatus}.`);
        return { ...v, status: nextStatus };
      }
      return v;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 animate-slide-right flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl"
             style={{ background: 'rgba(11, 24, 48, 0.95)', borderColor: 'var(--primary)', backdropFilter: 'blur(10px)' }}>
          <CheckCircle2 size={16} className="text-green-400" />
          <span className="text-xs font-semibold text-white">{notification}</span>
        </div>
      )}

      {/* Header Title Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-3"
               style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--primary)' }}>
            <Shield size={12} />
            System Administration
          </div>
          <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            YatraX Command Center
          </h1>
          <p className="text-sm text-foreground-muted" style={{ color: 'var(--foreground-muted)' }}>
            Real-time control panel for operators, vehicle schedules, passenger requests, and network status.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onNavigate('dashboard')} className="btn-secondary text-xs px-4 py-2.5 flex items-center gap-1.5">
            ➔ Passenger View
          </button>
        </div>
      </div>

      {/* Main Admin Frame */}
      <div className="grid lg:grid-cols-[250px_1fr] gap-8 items-start">
        
        {/* Sidebar Navigation */}
        <aside className="card p-4 space-y-1.5 flex flex-col">
          <div className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 mb-2" style={{ color: 'var(--foreground-muted)' }}>
            Control Modules
          </div>
          {[
            { id: 'overview', label: 'Dashboard & KPI', icon: <BarChart3 size={15} /> },
            { id: 'operators', label: 'Transport Providers', icon: <Users size={15} /> },
            { id: 'inventory', label: 'Vehicle Inventory', icon: <Bus size={15} /> },
            { id: 'refunds', label: 'Refund Requests', icon: <FileText size={15} /> },
            { id: 'alerts', label: 'Emergency Alerts', icon: <AlertTriangle size={15} /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-500/10 text-[var(--primary)] border-l-2 border-[var(--primary)]'
                  : 'hover:bg-muted text-[var(--foreground-muted)]'
              }`}
              style={{ color: activeTab === tab.id ? 'var(--primary)' : 'var(--foreground-muted)' }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
          <div className="section-divider my-4" />
          <div className="rounded-xl p-3 text-[10px] space-y-1.5" style={{ background: 'var(--muted)' }}>
            <div className="flex items-center gap-2 font-bold" style={{ color: 'var(--foreground)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              API Gateway Online
            </div>
            <div className="text-[9px]" style={{ color: 'var(--foreground-muted)' }}>
              Ping: 12ms · Load: 4.8%
            </div>
          </div>
        </aside>

        {/* Dynamic Detail Content Panel */}
        <main className="space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* KPI Cards Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: 'Total Revenue', value: '₹14,58,200', change: '+12.4%', icon: <Wallet size={16} className="text-green-500" /> },
                  { title: 'System Bookings', value: '8,230', change: '+8.1%', icon: <FileText size={16} className="text-blue-500" /> },
                  { title: 'Active Fleets', value: '412 / 500', change: '82.4%', icon: <Bus size={16} className="text-cyan-500" /> },
                  { title: 'Refund Requests', value: '3 Pending', change: '1.2% Rate', icon: <AlertTriangle size={16} className="text-amber-500" /> },
                ].map((kpi, idx) => (
                  <div key={idx} className="card p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: 'var(--foreground-muted)' }}>{kpi.title}</span>
                      {kpi.icon}
                    </div>
                    <div className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{kpi.value}</div>
                    <div className="flex items-center gap-1 text-[9px] font-semibold">
                      <span className="text-green-400">{kpi.change}</span>
                      <span style={{ color: 'var(--foreground-muted)' }}>vs last week</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Graphical Operator Revenue Breakdown */}
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Revenue Source Share */}
                <div className="card p-5 space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <TrendingUp size={15} className="text-blue-400" /> Revenue Share by Operator
                  </h3>
                  <div className="space-y-3 pt-2">
                    {[
                      { name: 'Indian Railways (IRCTC)', pct: 54, rev: '₹7.8L', color: '#3B82F6' },
                      { name: 'State Government Buses (MSRTC)', pct: 28, rev: '₹4.0L', color: '#8B5CF6' },
                      { name: 'Private Operators (Buses & Cabs)', pct: 18, rev: '₹2.6L', color: '#22D3EE' },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-semibold">
                          <span style={{ color: 'var(--foreground)' }}>{item.name}</span>
                          <span style={{ color: 'var(--foreground-muted)' }}>{item.pct}% ({item.rev})</span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--muted)' }}>
                          <div className="h-full rounded-full animate-flow" style={{ width: `${item.pct}%`, background: item.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Audit Action Log */}
                <div className="card p-5 space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <Activity size={15} className="text-cyan-400" /> System Audit Actions
                  </h3>
                  <div className="space-y-3 pt-1 text-[11px]">
                    {[
                      { event: 'Emergency Expressway alert dispatched to passengers', actor: 'Admin Panel', time: '5m ago', type: 'warning' },
                      { event: 'Refund REF-8044 Approved (₹480 to Rohit K.)', actor: 'System Auto-Rule', time: '1h ago', type: 'success' },
                      { event: 'MSRTC Shivneri fleet count modified (➔ 88)', actor: 'Operator API Client', time: '3h ago', type: 'info' },
                      { event: 'New cab provider Registered: Ola Cabs', actor: 'API Token Auth', time: '1d ago', type: 'info' },
                    ].map((log, idx) => (
                      <div key={idx} className="flex justify-between items-start gap-4 pb-2.5 border-b border-white/5 last:border-0 last:pb-0">
                        <div className="flex gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                            log.type === 'warning' ? 'bg-amber-400' : log.type === 'success' ? 'bg-green-400' : 'bg-blue-400'
                          }`} />
                          <span className="font-medium" style={{ color: 'var(--foreground)' }}>{log.event}</span>
                        </div>
                        <div className="text-[9px] shrink-0 text-right" style={{ color: 'var(--foreground-muted)' }}>
                          <div>{log.actor}</div>
                          <div>{log.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mock Live Map Monitoring Panel */}
              <div className="card p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <MapPin size={15} className="text-red-400" /> Live Vehicle Position Radar
                  </h3>
                  <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full animate-pulse flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-green-400" /> 14 Active Journeys
                  </span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-white/5" style={{ height: '220px', background: '#060e1f' }}>
                  {/* Styled SVG Radar Grid */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="none">
                    <defs>
                      <pattern id="adminGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="600" height="220" fill="url(#adminGrid)" />
                    {/* Concentric circles */}
                    <circle cx="300" cy="110" r="100" fill="none" stroke="rgba(37,99,235,0.08)" strokeWidth="1" />
                    <circle cx="300" cy="110" r="50" fill="none" stroke="rgba(37,99,235,0.12)" strokeWidth="1" />
                    
                    {/* Simulated routes */}
                    <path d="M 100,50 Q 250,150 480,100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <path d="M 50,180 C 150,80 350,180 550,110" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    
                    {/* Moving vehicles */}
                    <g className="animate-pulse">
                      <circle cx="210" cy="100" r="5" fill="#22D3EE" />
                      <text x="220" y="103" fill="#22D3EE" fontSize="8" fontWeight="bold">SHIVNERI-4452</text>
                    </g>
                    <g className="animate-pulse">
                      <circle cx="380" cy="138" r="5" fill="#3B82F6" />
                      <text x="390" y="141" fill="#3B82F6" fontSize="8" fontWeight="bold">SHATABDI-1202</text>
                    </g>
                    <g className="animate-pulse">
                      <circle cx="150" cy="135" r="4" fill="#34D399" />
                      <text x="160" y="138" fill="#34D399" fontSize="8">OLA-CAB-80A</text>
                    </g>
                  </svg>
                  
                  {/* Legend Overlay */}
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md rounded-lg p-2 border border-white/10 text-[9px] space-y-1">
                    <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /><span className="text-white/70">Trains</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500" /><span className="text-white/70">Buses</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /><span className="text-white/70">Cabs/Autos</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: OPERATORS & PROVIDERS */}
          {activeTab === 'operators' && (
            <div className="space-y-6 animate-fade-in">
              <div className="card p-5 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <Users size={15} /> Transport Providers List
                  </h3>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search size={14} className="absolute left-3 top-2.5 text-white/30" />
                      <input
                        type="text"
                        placeholder="Search operators..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-base text-xs pl-8 pr-3 py-1.5 w-full sm:w-48"
                      />
                    </div>
                    <button
                      onClick={() => setShowAddOpForm(!showAddOpForm)}
                      className="btn-primary text-xs px-3 py-2 flex items-center gap-1.5 rounded-xl shrink-0"
                    >
                      <Plus size={14} /> Add Provider
                    </button>
                  </div>
                </div>

                {/* Add Operator Form Toggle */}
                {showAddOpForm && (
                  <form onSubmit={handleAddOperator} className="p-4 rounded-2xl border border-blue-500/30 grid sm:grid-cols-4 gap-4 items-end animate-slide-down" style={{ background: 'rgba(37,99,235,0.03)' }}>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase">Provider Name</label>
                      <input
                        type="text"
                        placeholder="e.g. SRS Travels"
                        value={newOpName}
                        onChange={(e) => setNewOpName(e.target.value)}
                        className="input-base text-xs px-3 py-2 w-full"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase">Ownership Type</label>
                      <select
                        value={newOpType}
                        onChange={(e) => setNewOpType(e.target.value as any)}
                        className="input-base text-xs px-3 py-2 w-full bg-[#060e1f]"
                      >
                        <option value="Private" className="bg-[#0b1830]">Private Operator</option>
                        <option value="Government" className="bg-[#0b1830]">Government Entity</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase">Category</label>
                      <select
                        value={newOpCategory}
                        onChange={(e) => setNewOpCategory(e.target.value as any)}
                        className="input-base text-xs px-3 py-2 w-full bg-[#060e1f]"
                      >
                        <option value="Bus" className="bg-[#0b1830]">Bus</option>
                        <option value="Train" className="bg-[#0b1830]">Train</option>
                        <option value="Cab" className="bg-[#0b1830]">Cab/Taxi</option>
                        <option value="Metro" className="bg-[#0b1830]">Metro</option>
                        <option value="Flight" className="bg-[#0b1830]">Flight</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="btn-primary text-xs py-2 px-4 rounded-xl flex-1">Register</button>
                      <button type="button" onClick={() => setShowAddOpForm(false)} className="btn-secondary text-xs py-2 px-4 rounded-xl">Cancel</button>
                    </div>
                  </form>
                )}

                {/* Operators Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-white/40 uppercase text-[9px] font-bold">
                        <th className="py-2.5 px-3">Provider / Operator</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Fleet Vehicles</th>
                        <th className="py-2.5 px-3">Reliability</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {operators
                        .filter(op => op.name.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map(op => (
                          <tr key={op.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                            <td className="py-3 px-3 font-semibold text-white">{op.name}</td>
                            <td className="py-3 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                op.type === 'Government' ? 'bg-amber-400/10 text-amber-400' : 'bg-blue-400/10 text-blue-400'
                              }`}>{op.type}</span>
                            </td>
                            <td className="py-3 px-3">{op.category}</td>
                            <td className="py-3 px-3">{op.vehiclesCount || '—'}</td>
                            <td className="py-3 px-3 font-bold text-cyan-400">{op.reliability}%</td>
                            <td className="py-3 px-3">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                                op.status === 'Active' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                              }`}>
                                <span className={`w-1 h-1 rounded-full ${op.status === 'Active' ? 'bg-green-400' : 'bg-red-400'}`} />
                                {op.status}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right space-x-1.5">
                              <button
                                onClick={() => toggleOperatorStatus(op.id)}
                                className={`p-1.5 rounded-lg border text-white/60 hover:text-white transition-all hover:scale-105 ${
                                  op.status === 'Active' ? 'hover:border-red-500/50 hover:bg-red-500/10' : 'hover:border-green-500/50 hover:bg-green-500/10'
                                }`}
                                style={{ borderColor: 'var(--border)' }}
                                title="Toggle Status"
                              >
                                <Power size={11} />
                              </button>
                              <button
                                onClick={() => deleteOperator(op.id)}
                                className="p-1.5 rounded-lg border hover:border-red-500/50 hover:bg-red-500/10 text-white/60 hover:text-white transition-all hover:scale-105"
                                style={{ borderColor: 'var(--border)' }}
                                title="Delete"
                              >
                                <Trash2 size={11} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VEHICLE & SEAT INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="space-y-6 animate-fade-in">
              <div className="card p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <Bus size={15} /> Active Fleet Inventory &amp; Seat Capacity
                  </h3>
                  <button onClick={() => triggerToast('Refreshing live inventories...')} className="btn-secondary text-[10px] px-2.5 py-1.5 flex items-center gap-1.5">
                    <RefreshCw size={10} className="animate-spin-slow" /> Sync Inventory
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-white/40 uppercase text-[9px] font-bold">
                        <th className="py-2.5 px-3">Vehicle ID</th>
                        <th className="py-2.5 px-3">Vehicle / Carrier</th>
                        <th className="py-2.5 px-3">Route</th>
                        <th className="py-2.5 px-3 text-center">Total Capacity</th>
                        <th className="py-2.5 px-3 text-center">Available Seats</th>
                        <th className="py-2.5 px-3">Schedule Status</th>
                        <th className="py-2.5 px-3 text-right">Inventory Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vehicles.map(v => (
                        <tr key={v.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          <td className="py-3 px-3 font-mono text-cyan-400">{v.id}</td>
                          <td className="py-3 px-3">
                            <div>
                              <div className="font-semibold text-white">{v.name}</div>
                              <div className="text-[9px] text-white/40">{v.type}</div>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-medium">{v.route}</td>
                          <td className="py-3 px-3 text-center font-semibold">{v.capacity}</td>
                          <td className="py-3 px-3 text-center font-bold" style={{ color: v.availableSeats === 0 ? 'var(--error)' : 'var(--success)' }}>
                            {v.availableSeats === 0 ? 'SOLD OUT' : v.availableSeats}
                          </td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              v.status === 'On Schedule' ? 'bg-green-400/10 text-green-400' :
                              v.status === 'Delayed' ? 'bg-amber-400/10 text-amber-400' : 'bg-red-400/10 text-red-400'
                            }`}>{v.status}</span>
                          </td>
                          <td className="py-3 px-3 text-right space-x-1.5">
                            <button
                              onClick={() => handleToggleVehicleStatus(v.id)}
                              className="px-2.5 py-1 rounded border text-[10px] text-white/70 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              Update Schedule
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BOOKINGS & REFUNDS QUEUE */}
          {activeTab === 'refunds' && (
            <div className="space-y-6 animate-fade-in">
              <div className="card p-5 space-y-4">
                <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  <FileText size={15} /> Passenger Refund Actions Queue
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-white/40 uppercase text-[9px] font-bold">
                        <th className="py-2.5 px-3">Refund ID</th>
                        <th className="py-2.5 px-3">Passenger</th>
                        <th className="py-2.5 px-3">Route Detail</th>
                        <th className="py-2.5 px-3">Amount</th>
                        <th className="py-2.5 px-3">Refund Reason</th>
                        <th className="py-2.5 px-3">Queue Status</th>
                        <th className="py-2.5 px-3 text-right">Approval Commands</th>
                      </tr>
                    </thead>
                    <tbody>
                      {refunds.map(ref => (
                        <tr key={ref.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          <td className="py-3 px-3 font-mono text-cyan-400">{ref.id}</td>
                          <td className="py-3 px-3 font-semibold text-white">{ref.passengerName}</td>
                          <td className="py-3 px-3">{ref.route}</td>
                          <td className="py-3 px-3 font-bold">₹{ref.amount}</td>
                          <td className="py-3 px-3 text-white/60 max-w-xs truncate" title={ref.reason}>{ref.reason}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              ref.status === 'Pending' ? 'bg-amber-400/10 text-amber-400' :
                              ref.status === 'Approved' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                            }`}>{ref.status}</span>
                          </td>
                          <td className="py-3 px-3 text-right space-x-1.5">
                            {ref.status === 'Pending' ? (
                              <>
                                <button
                                  onClick={() => handleRefundAction(ref.id, 'Approved')}
                                  className="p-1 rounded-lg border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:border-green-500/50 hover:scale-105 transition-all"
                                  title="Approve Refund"
                                >
                                  <Check size={12} />
                                </button>
                                <button
                                  onClick={() => handleRefundAction(ref.id, 'Rejected')}
                                  className="p-1 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:border-red-500/50 hover:scale-105 transition-all"
                                  title="Reject Refund"
                                >
                                  <XCircle size={12} />
                                </button>
                              </>
                            ) : (
                              <span className="text-[10px] text-white/30 font-medium italic">Processed</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BROADCAST EMERGENCIES & SYSTEM ALERTS */}
          {activeTab === 'alerts' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid md:grid-cols-[1.2fr_1fr] gap-6">
                
                {/* Dispatch Alert Form */}
                <div className="card p-5 space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <Send size={15} /> Dispatch Global Passenger Alert
                  </h3>
                  <form onSubmit={handleDispatchAlert} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase">Broadcast Message</label>
                      <textarea
                        rows={4}
                        placeholder="e.g. Pune expressway closed due to maintenance. Cabs will follow alternate routes..."
                        value={alertText}
                        onChange={(e) => setAlertText(e.target.value)}
                        className="input-base text-xs p-3 w-full"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase">Severity Level</label>
                      <div className="flex gap-4">
                        {[
                          { val: 'info', label: 'ℹ️ Info Notice', color: 'border-blue-500/30' },
                          { val: 'warning', label: '⚠️ Warning Alert', color: 'border-amber-500/30' },
                          { val: 'critical', label: '🚨 Critical Emergency', color: 'border-red-500/30' },
                        ].map(s => (
                          <label key={s.val} className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold">
                            <input
                              type="radio"
                              name="severity"
                              value={s.val}
                              checked={alertSeverity === s.val}
                              onChange={() => setAlertSeverity(s.val as any)}
                              className="accent-blue-600"
                            />
                            {s.label}
                          </label>
                        ))}
                      </div>
                    </div>
                    <button type="submit" className="btn-primary text-xs py-2.5 px-4 w-full flex items-center justify-center gap-2 rounded-xl">
                      <Send size={14} /> Dispatch Realtime Broadcast
                    </button>
                  </form>
                </div>

                {/* Active System Broadcasts */}
                <div className="card p-5 space-y-4">
                  <h3 className="text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <AlertTriangle size={15} /> Active Bulletins
                  </h3>
                  <div className="space-y-3 pt-1 text-[11px]">
                    {activeAlerts.map(alert => (
                      <div key={alert.id} className="p-3.5 rounded-xl border space-y-1 flex gap-3 items-start"
                           style={{
                             background: alert.severity === 'critical' ? 'rgba(239,68,68,0.05)' :
                                         alert.severity === 'warning' ? 'rgba(245,158,11,0.05)' : 'rgba(37,99,235,0.05)',
                             borderColor: alert.severity === 'critical' ? 'rgba(239,68,68,0.2)' :
                                          alert.severity === 'warning' ? 'rgba(245,158,11,0.2)' : 'rgba(37,99,235,0.2)'
                           }}>
                        <div className="mt-0.5">
                          {alert.severity === 'critical' ? '🚨' : alert.severity === 'warning' ? '⚠️' : 'ℹ️'}
                        </div>
                        <div className="space-y-1 flex-1">
                          <p className="font-semibold text-white leading-relaxed">{alert.text}</p>
                          <div className="flex justify-between items-center text-[9px] text-white/30">
                            <span>Broadcast Status: Active</span>
                            <span>{alert.date}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
