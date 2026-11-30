import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSSE } from '../context/SSEContext';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { getDocumentViewUrl, getDocumentImageUrl } from '../utils/documentViewer';
import { FileText, FileCheck, Eye, Search, Calendar, MessageSquare, AlertCircle, CheckCircle, Truck, ClipboardList, Clock, MapPin, Ban, Pencil, Trash2 } from 'lucide-react';

const formatDMY = (dateStr) => {
  if (!dateStr) return '-';
  if (typeof dateStr === 'string') {
    const clean = dateStr.split('T')[0].split(' ')[0];
    const parts = clean.split('-');
    if (parts.length === 3) {
      const year = parts[0];
      const month = parts[1].padStart(2, '0');
      const day = parts[2].padStart(2, '0');
      return `${day}/${month}/${year}`;
    }
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return String(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

export default function MyDemandsList() {
  const { token } = useAuth();
  const { events } = useSSE();
  const navigate = useNavigate();
  const [demands, setDemands] = useState([]);
  const [selectedDemand, setSelectedDemand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusSlicer, setStatusSlicer] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileView, setIsMobileView] = useState(() => {
    try {
      const saved = localStorage.getItem('ncc_view_mode');
      if (saved) return saved === 'mobile';
      if (typeof document !== 'undefined' && document.documentElement.getAttribute('data-mobile-view') === 'true') {
        return true;
      }
      if (typeof window !== 'undefined') return window.innerWidth < 768;
    } catch (e) {}
    return false;
  });

  useEffect(() => {
    const handleViewModeChange = (e) => {
      if (e?.detail && typeof e.detail.isMobileView === 'boolean') {
        setIsMobileView(e.detail.isMobileView);
      }
    };
    window.addEventListener('ncc-view-mode-change', handleViewModeChange);
    return () => window.removeEventListener('ncc-view-mode-change', handleViewModeChange);
  }, []);

  const fetchDemands = useCallback(async () => {
    try {
      const res = await fetch('/api/demands', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setDemands(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setDemands([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchDemands();
  }, [fetchDemands]);

  useEffect(() => {
    if (events?.DEMAND_UPDATED || events?.NEW_NOTIFICATION || events?.timestamp) {
      fetchDemands();
    }
  }, [events?.DEMAND_UPDATED, events?.NEW_NOTIFICATION, events?.timestamp, fetchDemands]);

  const handleCancelDemand = async (dem) => {
    const reason = window.prompt(`Why do you want to cancel demand ${dem.demand_number} for ${formatDMY(dem.demand_date)}?`);
    if (reason === null) return;
    try {
      const res = await fetch(`/api/demands/${dem.id}/cancel`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reason: reason || 'Cancelled by Institution (ANO)' })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to cancel demand');
      fetchDemands();
      window.dispatchEvent(new Event('demand-status-changed'));
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    const handleSync = () => fetchDemands();
    window.addEventListener('demand-status-changed', handleSync);
    return () => window.removeEventListener('demand-status-changed', handleSync);
  }, [fetchDemands]);

  const safeDemands = Array.isArray(demands) ? demands : [];
  const countAll = safeDemands.length;
  const countAccepted = safeDemands.filter(d => d.status === 'ACCEPTED').length;
  const countDelivered = safeDemands.filter(d => d.delivery_status === 'DELIVERED').length;
  const countPending = safeDemands.filter(d => d.status === 'PENDING' || d.status === 'SUBMITTED').length;
  const countRejected = safeDemands.filter(d => d.status === 'REJECTED' || d.status === 'CANCELLED').length;

  const filteredDemands = safeDemands.filter((dem) => {
    if (statusSlicer === 'ACCEPTED' && dem.status !== 'ACCEPTED') return false;
    if (statusSlicer === 'DELIVERED' && dem.delivery_status !== 'DELIVERED') return false;
    if (statusSlicer === 'PENDING' && dem.status !== 'PENDING' && dem.status !== 'SUBMITTED') return false;
    if (statusSlicer === 'REJECTED' && dem.status !== 'REJECTED' && dem.status !== 'CANCELLED') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNum = dem.demand_number?.toLowerCase().includes(q);
      const matchPurpose = dem.purpose?.toLowerCase().includes(q);
      const matchDate = dem.demand_date?.toLowerCase().includes(q);
      if (!matchNum && !matchPurpose && !matchDate) return false;
    }

    return true;
  });

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading your placed demands...</div>;
  }

  return (
    <div className={`w-full ${isMobileView ? 'space-y-2.5 px-2.5 py-2' : 'space-y-6'}`}>
      {/* TOP SLICER NAVIGATION */}
      <div className={`flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-200/80 ${isMobileView ? 'gap-2 pb-2.5' : 'gap-4 pb-4'}`}>
        {/* Status Slicer */}
        <div className={`flex items-center overflow-x-auto no-scrollbar bg-slate-100/90 border border-slate-200/90 shadow-inner ${isMobileView ? 'gap-1 p-1 rounded-xl' : 'gap-1.5 p-1 rounded-2xl'}`}>
          <button
            onClick={() => setStatusSlicer('ALL')}
            className={`flex items-center gap-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${isMobileView ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs gap-2'} ${statusSlicer === 'ALL'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
          >
            <ClipboardList className="w-3.5 h-3.5 text-blue-600" />
            <span>{isMobileView ? 'All' : 'All Demands'}</span>
            <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono font-bold ${statusSlicer === 'ALL' ? 'bg-blue-50 text-blue-700' : 'bg-slate-200 text-slate-600'
              }`}>
              {countAll}
            </span>
          </button>

          <button
            onClick={() => setStatusSlicer('ACCEPTED')}
            className={`flex items-center gap-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${isMobileView ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs gap-2'} ${statusSlicer === 'ACCEPTED'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
          >
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Accepted</span>
            <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono font-bold ${statusSlicer === 'ACCEPTED' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-200 text-slate-600'
              }`}>
              {countAccepted}
            </span>
          </button>

          <button
            onClick={() => setStatusSlicer('DELIVERED')}
            className={`flex items-center gap-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${isMobileView ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs gap-2'} ${statusSlicer === 'DELIVERED'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
          >
            <Truck className="w-3.5 h-3.5 text-teal-600" />
            <span>Delivered</span>
            <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono font-bold ${statusSlicer === 'DELIVERED' ? 'bg-teal-50 text-teal-700' : 'bg-slate-200 text-slate-600'
              }`}>
              {countDelivered}
            </span>
          </button>

          <button
            onClick={() => setStatusSlicer('PENDING')}
            className={`flex items-center gap-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${isMobileView ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs gap-2'} ${statusSlicer === 'PENDING'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{isMobileView ? 'Pending' : 'Pending Review'}</span>
            <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono font-bold ${statusSlicer === 'PENDING' ? 'bg-amber-50 text-amber-700' : 'bg-slate-200 text-slate-600'
              }`}>
              {countPending}
            </span>
          </button>

          <button
            onClick={() => setStatusSlicer('REJECTED')}
            className={`flex items-center gap-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${isMobileView ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs gap-2'} ${statusSlicer === 'REJECTED'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80 font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
            <span>{isMobileView ? 'Rejected' : 'Rejected / Cancelled'}</span>
            <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-mono font-bold ${statusSlicer === 'REJECTED' ? 'bg-rose-50 text-rose-700' : 'bg-slate-200 text-slate-600'
              }`}>
              {countRejected}
            </span>
          </button>
        </div>

        {/* Search Slicer Input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ref, date, purpose..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-8 pr-3 text-xs rounded-xl bg-white border border-slate-200 shadow-2xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 ${isMobileView ? 'py-1.5' : 'py-2'}`}
          />
        </div>
      </div>

      {isMobileView ? (
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-black text-slate-900">Demand History</h2>
          <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
            {filteredDemands.length} / {demands.length}
          </span>
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">My Placed Refreshment Demands</h2>
              <p className="text-sm text-slate-500">Track status of demands placed by your institution</p>
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Showing {filteredDemands.length} of {demands.length} cadet refreshment requisition(s)
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>
              <strong>Cancellation & Track Record Policy:</strong> You can cancel any upcoming demand before dispatch using the <strong>Cancel</strong> button. Cancelled and Rejected demands remain in your track record with <strong>0 quantity and ₹0 amount</strong>.
            </span>
          </div>
        </>
      )}

      {/* DEMANDS LIST (Mobile Cards vs Desktop Table) */}
      {isMobileView ? (
        <div className="space-y-2.5 pb-4">
          {filteredDemands.length === 0 ? (
            <div className="p-6 text-center text-xs font-bold text-slate-400 bg-white rounded-2xl border border-slate-200">
              {demands.length === 0 ? 'No demands placed yet.' : 'No demands match the selected filter.'}
            </div>
          ) : (
            filteredDemands.map((dem) => {
              const isVoid = dem.status === 'REJECTED' || dem.status === 'CANCELLED';
              const qty = ((dem.year1_qty || 0) + (dem.year2_qty || 0) + (dem.year3_qty || 0)) || dem.total_quantity || dem.total_packets || 0;
              return (
                <div
                  key={dem.id}
                  onClick={() => setSelectedDemand(dem)}
                  className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs space-y-2 cursor-pointer hover:border-slate-300 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono font-black text-xs text-blue-600">{dem.demand_number}</span>
                      <span className="text-[11px] font-semibold text-slate-500 ml-2">{formatDMY(dem.demand_date)}</span>
                    </div>
                    <StatusBadge
                      status={dem.status}
                      deliveryStatus={dem.delivery_status}
                      demand={dem}
                      onClick={(e) => { e.stopPropagation(); setSelectedDemand(dem); }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">
                      {isVoid ? '0 Pkts' : `${qty} Pkts`}
                    </span>
                    {isVoid ? (
                      <span className="font-mono font-black text-rose-600">
                        ₹0
                        {dem.original_amount > 0 && (
                          <span className="text-[10px] text-slate-400 line-through ml-1 font-normal">
                            ₹{Number(dem.original_amount).toLocaleString('en-IN')}
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="font-mono font-black text-emerald-600">
                        ₹{(dem.total_amount || 0).toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  {isVoid && dem.review_remarks && (
                    <div className="text-[10px] font-medium text-rose-600 italic truncate">
                      Reason: {dem.review_remarks}
                    </div>
                  )}

                  <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-1.5 flex-wrap" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {dem.delivery_receipt_url ? (
                        <a
                          href={getDocumentViewUrl(dem.delivery_receipt_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                        >
                          <FileText className="w-3 h-3" /> Receipt
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium bg-slate-100 text-slate-400 border border-slate-200">
                          Receipt (Pending)
                        </span>
                      )}
                      {dem.invoice_url ? (
                        <a
                          href={getDocumentViewUrl(dem.invoice_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
                        >
                          <FileCheck className="w-3 h-3" /> Invoice
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-medium bg-slate-100 text-slate-400 border border-slate-200">
                          Invoice (Pending)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {(dem.status === 'PENDING' || dem.status === 'SUBMITTED') && dem.delivery_status !== 'DELIVERED' && (
                        <>
                          <button
                            onClick={() => navigate('/raise-demand', { state: { editDemand: dem } })}
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
                            title="Edit Demand"
                            aria-label="Edit Demand"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleCancelDemand(dem)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer"
                            title="Delete / Cancel Demand"
                            aria-label="Delete Demand"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setSelectedDemand(dem)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-[10px] font-black cursor-pointer"
                      >
                        VIEW
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
      <div className="glass-panel rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/80 text-xs font-semibold uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-4">Demand Ref</th>
                <th className="p-4">Demand Date</th>
                <th className="p-4">Venue</th>
                <th className="p-4">Total Items</th>
                <th className="p-4">Rate/Pkt</th>
                <th className="p-4">Grand Total</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Proofs / Bills</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDemands.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-slate-500 font-medium">
                    {demands.length === 0 ? 'No demands placed yet.' : 'No demands match the selected slicer / filter.'}
                  </td>
                </tr>
              ) : (
                filteredDemands.map((dem) => (
                  <tr key={dem.id} className="hover:bg-orange-50/60 transition-colors">
                    <td className="p-4 font-mono font-bold text-blue-600">{dem.demand_number}</td>
                    <td className="p-4 text-slate-700">{formatDMY(dem.demand_date)}</td>
                    <td className="p-4 text-slate-800 font-medium max-w-xs truncate" title={dem.complete_address || dem.purpose}>
                      {dem.complete_address && !/^\d+$/.test(dem.complete_address.trim())
                        ? dem.complete_address 
                        : (dem.purpose || 'Venue HQ')}
                    </td>
                    <td className="p-4 text-slate-700">
                      {(dem.status === 'REJECTED' || dem.status === 'CANCELLED') ? (
                        <div className="flex flex-col">
                          <span className="font-bold text-rose-600">0 items</span>
                          {dem.original_quantity > 0 && (
                            <span className="text-[10px] text-slate-400 line-through">
                              (was {dem.original_quantity} items)
                            </span>
                          )}
                        </div>
                      ) : (
                        `${dem.total_quantity || 0} items`
                      )}
                    </td>
                    <td className="p-4 text-slate-700 font-medium">
                      ₹{dem.custom_unit_rate ? Number(dem.custom_unit_rate).toFixed(2) : (dem.avg_unit_price ? Number(dem.avg_unit_price).toFixed(2) : (dem.total_quantity ? (dem.total_amount / dem.total_quantity).toFixed(2) : '75.00'))}
                    </td>
                    <td className="p-4 font-bold text-emerald-600">
                      {(dem.status === 'REJECTED' || dem.status === 'CANCELLED') ? (
                        <div className="flex flex-col">
                          <span className="font-bold text-rose-600">₹0</span>
                          {dem.original_amount > 0 && (
                            <span className="text-[10px] text-slate-400 line-through">
                              (was ₹{Number(dem.original_amount).toLocaleString('en-IN')})
                            </span>
                          )}
                        </div>
                      ) : (
                        `₹${(dem.total_amount || 0).toLocaleString('en-IN')}`
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1 items-start">
                        <StatusBadge status={dem.status} deliveryStatus={dem.delivery_status} demand={dem} onClick={(e) => { e.stopPropagation(); setSelectedDemand(dem); }} />
                        {(dem.status === 'REJECTED' || dem.status === 'CANCELLED') && dem.review_remarks && (
                          <span className="text-[10px] font-medium text-rose-600 italic max-w-[180px] truncate" title={dem.review_remarks}>
                            Reason: {dem.review_remarks}
                          </span>
                        )}
                        {dem.delivery_partner_name && dem.delivery_status !== 'DELIVERED' && dem.status !== 'REJECTED' && dem.status !== 'CANCELLED' && (
                          <span className="text-[10px] font-bold text-slate-500">
                            Handler: {dem.delivery_partner_name}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 flex-wrap">
                        {(dem.status === 'PENDING' || dem.status === 'SUBMITTED') && (
                          <button
                            onClick={() => navigate('/raise-demand', { state: { editDemand: dem } })}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors shadow-2xs cursor-pointer"
                            title="Edit Demand"
                          >
                            <FileText className="w-3.5 h-3.5 text-blue-600" /> Edit
                          </button>
                        )}
                        {['PENDING', 'SUBMITTED', 'APPROVED'].includes(dem.status) && dem.delivery_status !== 'DELIVERED' && (
                          <button
                            onClick={() => handleCancelDemand(dem)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors shadow-2xs cursor-pointer"
                            title="Cancel this demand for this date"
                          >
                            <Ban className="w-3.5 h-3.5 text-rose-600" /> Cancel
                          </button>
                        )}
                        {dem.delivery_receipt_url ? (
                          <a
                            href={getDocumentViewUrl(dem.delivery_receipt_url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors shadow-2xs"
                            title="View Signed Delivery Receipt"
                          >
                            <FileText className="w-3.5 h-3.5 text-emerald-600" /> Receipt
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-400 border border-slate-200">
                            Receipt (Pending)
                          </span>
                        )}

                        {dem.invoice_url ? (
                          <a
                            href={getDocumentViewUrl(dem.invoice_url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors shadow-2xs"
                            title="View Bill / Invoice"
                          >
                            <FileCheck className="w-3.5 h-3.5 text-indigo-600" /> Bill
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-400 border border-slate-200">
                            Bill (Pending)
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* DETAIL MODAL */}
      {selectedDemand && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-200 p-6 space-y-6 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-mono text-blue-600 font-bold">{selectedDemand.demand_number}</span>
                <h3 className="text-xl font-bold text-slate-900">{selectedDemand.purpose}</h3>
              </div>
              <StatusBadge status={selectedDemand.status} deliveryStatus={selectedDemand.delivery_status} demand={selectedDemand} />
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block font-medium">Requisition Date:</span>
                <span className="text-slate-800 font-bold text-sm">{formatDMY(selectedDemand.demand_date)}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-medium">NCC Unit Jurisdiction:</span>
                <span className="text-slate-800 font-bold text-sm">{selectedDemand.unit_name}</span>
              </div>
            </div>

            {/* Review Remarks if any */}
            {selectedDemand.review_remarks && (
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1">
                <span className="text-xs font-semibold text-amber-500 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" /> NCC Unit Remarks / Decision Rationale
                </span>
                <p className="text-xs text-slate-700 italic">{selectedDemand.review_remarks}</p>
                {selectedDemand.reviewed_by_name && (
                  <p className="text-[11px] text-slate-500 text-right">Reviewed by: {selectedDemand.reviewed_by_name} at {selectedDemand.reviewed_at}</p>
                )}
              </div>
            )}

            {/* Vendor Uploaded Proofs (Receipt & Invoice) */}
            {(selectedDemand.delivery_receipt_url || selectedDemand.invoice_url) && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Vendor Delivery Proof & Documents
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {selectedDemand.delivery_receipt_url && (
                    <div className="inline-flex items-center gap-1">
                      <a
                        href={getDocumentViewUrl(selectedDemand.delivery_receipt_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm transition-all"
                      >
                        <FileCheck className="w-4 h-4" /> View Signed Receipt
                      </a>
                      {selectedDemand.delivery_receipt_url.includes('cloudinary.com') && selectedDemand.delivery_receipt_url.toLowerCase().endsWith('.pdf') && (
                        <a
                          href={getDocumentImageUrl(selectedDemand.delivery_receipt_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs"
                          title="Open preview as image"
                        >
                          Image
                        </a>
                      )}
                    </div>
                  )}
                  {selectedDemand.invoice_url && (
                    <div className="inline-flex items-center gap-1">
                      <a
                        href={getDocumentViewUrl(selectedDemand.invoice_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm transition-all"
                      >
                        <FileText className="w-4 h-4" /> View Bill / Invoice
                      </a>
                      {selectedDemand.invoice_url.includes('cloudinary.com') && selectedDemand.invoice_url.toLowerCase().endsWith('.pdf') && (
                        <a
                          href={getDocumentImageUrl(selectedDemand.invoice_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-300 font-bold text-xs"
                          title="Open preview as image"
                        >
                          Image
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Items List */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Requested Refreshment Breakdown</h4>
              <div className="space-y-2">
                {selectedDemand.items?.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-white/90 border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-900">{item.item_name}</div>
                      <span className="text-slate-500">{item.year_group} • ₹{item.unit_price_snapshot} per {item.unit_of_measure}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-extrabold text-blue-600 block">{item.quantity} {item.unit_of_measure}s</span>
                      <span className="text-emerald-600 font-semibold">₹{(item.quantity * item.unit_price_snapshot).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-4">
              <div className="text-xs text-slate-500">
                Total Estimated Cost: <span className="text-base font-black text-emerald-600">₹{(selectedDemand.total_amount || 0).toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={() => setSelectedDemand(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-all"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
