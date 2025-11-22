import React from 'react';
import { useData } from '../context/DataContext';
import { 
  BarChart, Activity, HardDrive, Clock, ArrowRight, ShoppingBag, FileText, ArrowLeftRight, 
  BarChart2, Wifi, Zap, Shuffle, Printer, LogIn, XSquare, Calendar, PlayCircle, RefreshCw, Database,
  Server, Users, CreditCard
} from 'lucide-react';

const MetricCard: React.FC<{
  title: string;
  subtitle: string;
  value: string;
  icon: React.ElementType;
  bgClass: string;
  iconBgClass?: string;
}> = ({ title, subtitle, value, icon: Icon, bgClass }) => (
  <div className={`${bgClass} text-white p-4 rounded shadow-sm relative overflow-hidden`}>
    <div className="flex justify-between items-start relative z-10">
      <div>
        <h3 className="text-xl font-bold">{value}</h3>
        <p className="font-bold text-sm mt-1">{title}</p>
        <p className="text-xs opacity-80 mt-1">{subtitle}</p>
      </div>
      <Icon className="w-12 h-12 opacity-20 absolute right-0 top-0" />
    </div>
    <div className="mt-4 pt-2 border-t border-white/20 flex items-center justify-center text-xs font-medium cursor-pointer hover:bg-white/10 -mx-4 -mb-4 py-2 transition-colors">
      <span className="mr-1">Lihat Detil</span>
      <ArrowRight className="w-3 h-3" />
    </div>
  </div>
);

const StatBox: React.FC<{
  label: string;
  value: string | number;
  icon: React.ElementType;
  date?: string;
}> = ({ label, value, icon: Icon, date }) => (
  <div className="bg-slate-200 rounded flex items-center p-2 shadow-sm border border-slate-300">
    <div className="bg-gray-500/10 p-3 rounded mr-3 flex items-center justify-center h-16 w-16">
        <Icon className="w-8 h-8 text-slate-600" />
    </div>
    <div className="flex-1">
      <h4 className="text-xs font-bold text-slate-600 uppercase underline mb-1">{label}</h4>
      <div className="flex items-center gap-2">
         {date ? (
            <span className="text-xs font-mono bg-slate-300 px-2 py-1 rounded text-slate-700">{date}</span>
         ) : (
             <div className="flex items-center gap-1 bg-slate-300 px-2 py-1 rounded">
                <span className="text-xs text-slate-600">👤</span>
                <span className="font-bold text-slate-800">{value}</span>
             </div>
         )}
      </div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const { invoices, customers, vouchers } = useData();

  // Calculated Metrics
  const incomeToday = invoices
    .filter(inv => inv.status === 'Paid' && inv.issuedDate === new Date().toISOString().split('T')[0])
    .reduce((acc, inv) => acc + inv.amount, 0);
  
  const totalInvoices = invoices.length;
  const activePPP = customers.filter(c => c.status === 'Active').length;
  const hotspotUsers = customers.filter(c => c.packageId.includes('HOTSPOT') || c.status === 'Trial').length; // Mock logic

  return (
    <div className="p-6 space-y-6">
      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Rp. 0" 
          subtitle="Income Hari Ini ( IDR )" 
          value={`Rp. ${incomeToday.toLocaleString()}`}
          icon={ShoppingBag} 
          bgClass="bg-emerald-500" 
        />
        <MetricCard 
          title={`${totalInvoices} Invoice`} 
          subtitle="Data Tagihan" 
          value={`${totalInvoices} Invoice`}
          icon={FileText} 
          bgClass="bg-amber-400" 
        />
        <MetricCard 
          title={`${activePPP} Users`} 
          subtitle="PPP Online" 
          value={`${activePPP} Users`}
          icon={ArrowLeftRight} 
          bgClass="bg-cyan-600" 
        />
        <MetricCard 
          title={`${hotspotUsers} Users`} 
          subtitle="HOTSPOT Online" 
          value={`${hotspotUsers} Users`}
          icon={BarChart2} 
          bgClass="bg-rose-500" 
        />
      </div>

      {/* System Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-1 bg-white p-1 rounded shadow-sm text-xs font-medium border border-slate-200">
        <div className="flex items-center px-4 py-2 bg-slate-100 rounded-sm">
            <Clock className="w-4 h-4 mr-2 text-slate-500" />
            <span className="text-slate-500 mr-2">UPTIME</span>
            <span className="font-bold text-slate-700">518 DAY 20 HOUR 50 MIN</span>
        </div>
        <div className="flex items-center px-4 py-2 bg-slate-100 rounded-sm">
            <Activity className="w-4 h-4 mr-2 text-slate-500" />
            <span className="text-slate-500 mr-2">RAM</span>
            <span className="font-bold text-slate-700">32668 MB TOTAL</span>
        </div>
        <div className="flex items-center px-4 py-2 bg-slate-100 rounded-sm">
            <Database className="w-4 h-4 mr-2 text-slate-500" />
            <span className="text-slate-500 mr-2">FREE RAM</span>
            <span className="font-bold text-slate-700">12189 MB FREE</span>
        </div>
        <div className="flex items-center px-4 py-2 bg-slate-100 rounded-sm">
            <HardDrive className="w-4 h-4 mr-2 text-slate-500" />
            <span className="text-slate-500 mr-2">HDD/SSD</span>
            <span className="font-bold text-slate-700">93.42 GB FREE</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column: Stats Grid */}
        <div className="flex-1 bg-white rounded shadow-sm border border-slate-200">
            {/* Tabs */}
            <div className="border-b border-slate-200 px-4">
                <div className="flex space-x-6">
                    <button className="py-4 px-2 border-b-2 border-slate-800 font-bold text-sm text-slate-800 flex items-center gap-2">
                        <div className="bg-slate-800 text-white rounded-full p-0.5"><Activity className="w-3 h-3"/></div>
                        Ringkasan
                    </button>
                    <button className="py-4 px-2 font-medium text-sm text-slate-500 hover:text-slate-700 flex items-center gap-2">
                        <FileText className="w-4 h-4"/> Aktivitas
                    </button>
                    <button className="py-4 px-2 font-medium text-sm text-slate-500 hover:text-slate-700 flex items-center gap-2">
                        <Activity className="w-4 h-4"/> Trafik
                    </button>
                </div>
            </div>

            {/* Grid Content */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatBox label="HOTSPOT USER" value={hotspotUsers} icon={BarChart2} />
                <StatBox label="PPPOE USER" value={activePPP} icon={Zap} />
                <StatBox label="VPN USER" value={4} icon={Shuffle} />
                
                <StatBox label="TOTAL VOUCHER" value={vouchers.length} icon={Printer} />
                <StatBox label="VC CREATED TODAY" value={0} icon={Printer} />
                <StatBox label="VC LOGIN TODAY" value={0} icon={LogIn} />
                
                <StatBox label="EXP VOUCHER" value={0} icon={XSquare} />
                <StatBox label="EXP CUSTOMER" value={68} icon={Calendar} />
                <StatBox label="NOVEMBER 23, 2025" value="03:30:36" icon={Calendar} date="03:30:36" />
            </div>
        </div>

        {/* Right Column: Service Info */}
        <div className="w-full lg:w-96 space-y-6">
            <div className="bg-white rounded shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                    <h3 className="font-bold text-slate-700 text-sm flex items-center gap-2">
                        <Activity className="w-4 h-4" /> Informasi Layanan
                    </h3>
                </div>
                <div className="p-4 space-y-4 text-sm">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <div className="flex items-center gap-2 text-slate-600">
                            <Database className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">CORE RADIUS</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded">✓ Running</span>
                            <button className="px-2 py-0.5 border border-slate-300 text-[10px] font-bold rounded hover:bg-slate-50 flex items-center gap-1">
                                <RefreshCw className="w-3 h-3" /> RESTART
                            </button>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                            <Server className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">MIKROTIK</span>
                        </div>
                        <div className="bg-slate-100 px-3 py-2 rounded text-xs font-bold text-slate-700 border border-slate-200">
                            12 Router | 28 Quota
                        </div>
                        <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                             <div className="h-full bg-cyan-400 w-1/3"></div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                            <Wifi className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">SESSION</span>
                        </div>
                        <div className="bg-slate-100 px-3 py-2 rounded text-xs font-bold text-slate-700 border border-slate-200">
                           3857 📡 | 1143 Quota
                        </div>
                         <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                             <div className="h-full bg-amber-400 w-3/4"></div>
                        </div>
                    </div>
                    
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                            <Users className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">PELANGGAN</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                             <span>👥 Unlimited</span>
                        </div>
                         <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                             <div className="h-full bg-emerald-500 w-full"></div>
                        </div>
                    </div>

                     <div className="space-y-1">
                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                            <CreditCard className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">VOUCHER</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                             <span>💳 Unlimited</span>
                        </div>
                         <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                             <div className="h-full bg-emerald-500 w-full"></div>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-slate-600 mb-2">
                            <Calendar className="w-4 h-4" />
                            <span className="font-semibold text-xs uppercase">JATUH TEMPO</span>
                        </div>
                        <span className="bg-emerald-500 text-white px-2 py-1 rounded text-xs font-bold">
                            📅 June 22, 2026
                        </span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};