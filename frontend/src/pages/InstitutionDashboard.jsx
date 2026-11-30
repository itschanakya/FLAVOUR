import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Coffee, 
  History, 
  Building2, 
  Search, 
  Trash2, 
  RefreshCw, 
  Printer,
  Calendar,
  MapPin,
  Clock,
  FileText,
  FileCheck,
  Eye,
  Pencil,
  FileEdit,
  Truck,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  AlertTriangle,
  User
} from 'lucide-react';
import { IndianRupee } from 'lucide-react';
import DemandDetailSidePanel from '../components/DemandDetailSidePanel';
import CustomDateInput from '../components/CustomDateInput';
import StatusBadge from '../components/StatusBadge';
import { useSSE } from '../context/SSEContext';
import { validateDemandCutoff, getEarliestAllowedDateForANO, getCutoffInfoBanner } from '../utils/demandCutoff';

const formatDMY = (dateStr) => {
  if (!dateStr) return '-';
  if (typeof dateStr === 'string') {
    const cleanDate = dateStr.split('T')[0].split(' ')[0];
    const parts = cleanDate.split('-');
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

const formatTimeDisplay = (timeStr, fallbackDateStr) => {
  if (timeStr && typeof timeStr === 'string' && timeStr.trim()) {
    const clean = timeStr.trim();
    if (clean.includes('AM') || clean.includes('PM')) return clean;
    const parts = clean.split(':');
    if (parts.length >= 2) {
      const h = parseInt(parts[0], 10);
      const m = parts[1].padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${String(h12).padStart(2, '0')}:${m} ${ampm}`;
    }
    return clean;
  }
  if (fallbackDateStr) {
    const d = new Date(fallbackDateStr);
    if (!isNaN(d.getTime())) {
      let h = d.getHours();
      const m = String(d.getMinutes()).padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      return `${String(h).padStart(2, '0')}:${m} ${ampm}`;
    }
  }
  return '08:00 AM';
};

export default function InstitutionDashboard() {
  const { user, token } = useAuth();
  const { events } = useSSE();
  const [instDetails, setInstDetails] = useState(null);
  const [recentDemands, setRecentDemands] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDemand, setSelectedDemand] = useState(null);
  const [editDemandData, setEditDemandData] = useState(null);
  const [isMobileView, setIsMobileView] = useState(() => {
    try {
      const saved = localStorage.getItem('ncc_view_mode');
      if (saved) return saved === 'mobile';
      if (typeof document !== 'undefined' && document.documentElement.getAttribute('data-mobile-view') === 'true') {
        return true;
      }
      if (typeof window !== 'undefined') {
        return window.innerWidth < 768;
      }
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
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Form State
  const [demandPrefix, setDemandPrefix] = useState('FIRST');
  const [year1, setYear1] = useState('');
  const [year2, setYear2] = useState('');
  const [year3, setYear3] = useState('');
  const [totalDemanded, setTotalDemanded] = useState('');
  const [cutoffSettings, setCutoffSettings] = useState({
    cutoffDay: 'Friday',
    cutoffTime: '14:00',
    notice: '',
    enabled: true
  });
  const [earliestAllowedDate, setEarliestAllowedDate] = useState(() => getEarliestAllowedDateForANO());
  const [demandDate, setDemandDate] = useState(() => getEarliestAllowedDateForANO());
  const [demandTime, setDemandTime] = useState('08:00');
  const [venue, setVenue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [cutoffWarning, setCutoffWarning] = useState('');
  const [cutoffInfo, setCutoffInfo] = useState(() => getCutoffInfoBanner());

  // Dedicated Cut-Off Settings Fetcher with cache-busting
  const fetchCutoffSettings = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`/api/demands/cutoff-settings?t=${Date.now()}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        const newSettings = {
          cutoffDay: data.cutoffDay || 'Friday',
          cutoffTime: data.cutoffTime || '14:00',
          notice: data.notice || '',
          enabled: data.enabled !== undefined ? Boolean(data.enabled) : true
        };
        setCutoffSettings(newSettings);
        setCutoffInfo(getCutoffInfoBanner(new Date(), newSettings));
        const earliest = getEarliestAllowedDateForANO(new Date(), newSettings);
        setEarliestAllowedDate(earliest);
        setDemandDate(prev => prev < earliest ? earliest : prev);
      }
    } catch (err) {
      console.warn('Error fetching cutoff settings:', err);
    }
  }, [token]);

  // Periodically refresh cutoff countdown & date constraints every 1s
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCutoffInfo(getCutoffInfoBanner(now, cutoffSettings));
      setEarliestAllowedDate(getEarliestAllowedDateForANO(now, cutoffSettings));
    }, 1000);
    return () => clearInterval(timer);
  }, [cutoffSettings]);

  // Real-time listener for unit cutoff changes (SSE, BroadcastChannel, and Window Events)
  useEffect(() => {
    const handleCutoffUpdate = (detail) => {
      const u = detail || events?.CUTOFF_SETTINGS_UPDATED;
      if (u) {
        const newSettings = {
          cutoffDay: u.demand_cutoff_day || u.cutoffDay || 'Friday',
          cutoffTime: u.demand_cutoff_time || u.cutoffTime || '14:00',
          notice: u.demand_cutoff_notice !== undefined ? u.demand_cutoff_notice : (u.notice || ''),
          enabled: u.demand_cutoff_enabled !== undefined ? Boolean(u.demand_cutoff_enabled) : (u.enabled !== undefined ? Boolean(u.enabled) : true)
        };
        setCutoffSettings(newSettings);
        setCutoffInfo(getCutoffInfoBanner(new Date(), newSettings));
        const earliest = getEarliestAllowedDateForANO(new Date(), newSettings);
        setEarliestAllowedDate(earliest);
        setDemandDate(prev => prev < earliest ? earliest : prev);
      }
      // Re-fetch from server as authoritative double check
      fetchCutoffSettings();
    };

    if (events?.CUTOFF_SETTINGS_UPDATED) {
      handleCutoffUpdate(events.CUTOFF_SETTINGS_UPDATED);
    }

    const onCustomEvent = (e) => handleCutoffUpdate(e.detail);
    window.addEventListener('cutoff-settings-changed', onCustomEvent);

    // Refresh immediately when tab is clicked / focused
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchCutoffSettings();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onVisibilityChange);

    return () => {
      window.removeEventListener('cutoff-settings-changed', onCustomEvent);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onVisibilityChange);
    };
  }, [events?.CUTOFF_SETTINGS_UPDATED, fetchCutoffSettings]);

  const handleDateChange = (val) => {
    setDemandDate(val);
    const check = validateDemandCutoff(val, new Date(), cutoffSettings);
    if (!check.valid) {
      setCutoffWarning(check.error);
    } else {
      setCutoffWarning('');
    }
  };

  const fetchDemandsHistory = useCallback(async () => {
    if (!token) return;
    try {
      const timestamp = Date.now();
      const demRes = await fetch(`/api/demands?t=${timestamp}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (demRes.ok) {
        const demData = await demRes.json();
        setRecentDemands(Array.isArray(demData) ? demData : []);
      }
    } catch (err) {
      console.error('Error fetching demand history:', err);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, []);

  // Real-time SSE listener
  useEffect(() => {
    if (events?.DEMAND_UPDATED || events?.NEW_NOTIFICATION || events?.timestamp) {
      fetchDemandsHistory();
    }
  }, [events?.DEMAND_UPDATED, events?.NEW_NOTIFICATION, events?.timestamp, fetchDemandsHistory]);

  // Window event & BroadcastChannel listener (updates only when actual event occurs, no awkward polling loop)
  useEffect(() => {
    const handleDemandStatusChange = () => {
      fetchDemandsHistory();
    };
    window.addEventListener('demand-status-changed', handleDemandStatusChange);
    window.addEventListener('notification-received', handleDemandStatusChange);

    return () => {
      window.removeEventListener('demand-status-changed', handleDemandStatusChange);
      window.removeEventListener('notification-received', handleDemandStatusChange);
    };
  }, [fetchDemandsHistory]);

  const getNextDate = (dayName) => {
    if (!dayName) return new Date().toISOString().split('T')[0];
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const targetIdx = days.indexOf(dayName);
    if (targetIdx === -1) return new Date().toISOString().split('T')[0];
    
    const now = new Date();
    const currentIdx = now.getDay();
    let daysUntil = targetIdx - currentIdx;
    if (daysUntil <= 0) daysUntil += 7;
    
    now.setDate(now.getDate() + daysUntil);
    return now.toISOString().split('T')[0];
  };

  const fetchData = async () => {
    try {
      // 1. Fetch institution details
      const instRes = await fetch(`/api/institutions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const instData = await instRes.json();
      if (instData && instData.length > 0) {
        const inst = instData[0];
        setInstDetails(inst);
        setVenue(inst.complete_address || inst.institution_name || '');
        
        // Extract Unit cut-off configuration
        const cDay = inst.demand_cutoff_day || 'Friday';
        const cTime = inst.demand_cutoff_time || '14:00';
        const cNotice = inst.demand_cutoff_notice || '';
        const cEnabled = inst.demand_cutoff_enabled !== undefined ? Boolean(inst.demand_cutoff_enabled) : true;
        const newSettings = { cutoffDay: cDay, cutoffTime: cTime, notice: cNotice, enabled: cEnabled };
        setCutoffSettings(newSettings);
        setCutoffInfo(getCutoffInfoBanner(new Date(), newSettings));
        const earliest = getEarliestAllowedDateForANO(new Date(), newSettings);
        setEarliestAllowedDate(earliest);

        // Auto-fetch 1st, 2nd, and 3rd year strengths directly from vacancy
        const y1 = inst.strength_1st_year !== undefined && inst.strength_1st_year !== null ? inst.strength_1st_year : 0;
        const y2 = inst.strength_2nd_year !== undefined && inst.strength_2nd_year !== null ? inst.strength_2nd_year : 0;
        const y3 = Number(inst.strength_3rd_year || 0) > 0 ? inst.strength_3rd_year : 0;
        setYear1(y1);
        setYear2(y2);
        setYear3(y3);
        setTotalDemanded(y1 + y2 + y3);

        // Auto-populate based on FIRST demand (default)
        if (inst.first_demand_day) {
          const nextDayDate = getNextDate(inst.first_demand_day);
          setDemandDate(nextDayDate < earliest ? earliest : nextDayDate);
          setDemandTime(inst.first_demand_time || '08:00');
        } else {
          setDemandDate(earliest);
        }
      }

      // 2. Fetch demands
      await fetchDemandsHistory();

      // 3. Fetch catalog
      const catRes = await fetch('/api/catalog', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const catData = await catRes.json();
      setCatalog(Array.isArray(catData) ? catData : []);

    } catch (err) {
      console.error(err);
      setCatalog([]);
    } finally {
      setLoading(false);
    }
  };

  const s1 = Number(instDetails?.strength_1st_year) || 0;
  const s2 = Number(instDetails?.strength_2nd_year) || 0;
  const s3 = Number(instDetails?.strength_3rd_year) || 0;
  const totalSanctioned = s1 + s2 + s3;
  
  // Mocking quotas based on sanctioned strength (usually 25 days)
  const annualQuota = totalSanctioned * 25;
  // Calculate consumed from history
  let consumedQuota = 0;
  let totalCost = 0;
  const safeDemands = Array.isArray(recentDemands) ? recentDemands : [];
  safeDemands.forEach(d => {
    consumedQuota += (Number(d.total_quantity) || 0);
    totalCost += (Number(d.total_amount) || 0);
  });
  const remainingQuota = annualQuota - consumedQuota;

  const safeCatalog = Array.isArray(catalog) ? catalog : [];
  const defaultItem = safeCatalog.find(c => c.item_name === 'Standard Refreshment Packet') || safeCatalog[0];
  const perPacketPrice = defaultItem ? Number(defaultItem.unit_price || 75.00) : 75.00;
  const demandTotalAmount = (parseInt(totalDemanded) || 0) * perPacketPrice;

  const totalStrInput = (parseInt(year1) || 0) + (parseInt(year2) || 0) + (parseInt(year3) || 0);

  const handleTotalDemandedChange = (val) => {
    setTotalDemanded(val);
    if (val === '') {
      setYear1('');
      setYear2('');
      setYear3('');
      return;
    }
    let target = parseInt(val);
    if (isNaN(target)) target = 0;
    if (target < 0) target = 0;
    if (target > totalSanctioned) target = totalSanctioned;

    if (totalSanctioned === 0) {
      setYear1(0);
      setYear2(0);
      setYear3(0);
      return;
    }

    // Distribute proportionally across sanctioned vacancies
    let y1 = Math.min(s1, Math.round(target * (s1 / totalSanctioned)));
    let y2 = Math.min(s2, Math.round(target * (s2 / totalSanctioned)));
    let y3 = s3 > 0 ? Math.min(s3, Math.round(target * (s3 / totalSanctioned))) : 0;

    let diff = target - (y1 + y2 + y3);

    if (diff > 0) {
      while (diff > 0) {
        if (y1 < s1) { y1++; diff--; }
        else if (y2 < s2) { y2++; diff--; }
        else if (s3 > 0 && y3 < s3) { y3++; diff--; }
        else break;
      }
    } else if (diff < 0) {
      while (diff < 0) {
        if (s3 > 0 && y3 > 0) { y3--; diff++; }
        else if (y2 > 0) { y2--; diff++; }
        else if (y1 > 0) { y1--; diff++; }
        else break;
      }
    }

    setYear1(y1);
    setYear2(y2);
    setYear3(s3 > 0 ? y3 : 0);
  };

  const adjustTotal = (delta) => {
    const current = parseInt(totalDemanded) || totalStrInput;
    const next = Math.max(0, Math.min(totalSanctioned, current + delta));
    handleTotalDemandedChange(next);
  };

  const handlePrefixChange = (prefix) => {
    setDemandPrefix(prefix);
    if (instDetails) {
      if (prefix === 'FIRST' && instDetails.first_demand_day) {
        setDemandDate(getNextDate(instDetails.first_demand_day));
        setDemandTime(instDetails.first_demand_time || '08:00');
      } else if (prefix === 'SECOND' && instDetails.second_demand_day) {
        setDemandDate(getNextDate(instDetails.second_demand_day));
        setDemandTime(instDetails.second_demand_time || '08:00');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (totalStrInput === 0) {
      setError('Please enter cadet strength.');
      return;
    }
    
    if (totalStrInput > totalSanctioned) {
      setError('Total attending exceeds sanctioned strength.');
      return;
    }

    if ((parseInt(year1) || 0) > s1) {
      setError(`1st Year quantity (${year1}) exceeds sanctioned strength (${s1}).`);
      return;
    }
    if ((parseInt(year2) || 0) > s2) {
      setError(`2nd Year quantity (${year2}) exceeds sanctioned strength (${s2}).`);
      return;
    }
    if (s3 > 0 && (parseInt(year3) || 0) > s3) {
      setError(`3rd Year quantity (${year3}) exceeds sanctioned strength (${s3}).`);
      return;
    }

    if (catalog.length === 0) {
      setError('No refreshment items available in catalog.');
      return;
    }

    // Weekly Cut-Off Enforcement for ANOs
    const cutoffCheck = validateDemandCutoff(demandDate, new Date(), cutoffSettings);
    if (!cutoffCheck.valid) {
      setError(cutoffCheck.error);
      setCutoffWarning(cutoffCheck.error);
      alert(cutoffCheck.error);
      return;
    }

    setSubmitting(true);
    try {
      const items = [];
      const defaultItem = catalog.find(c => c.item_name === 'Standard Refreshment Packet') || catalog[0];

      if (parseInt(year1) > 0) {
        items.push({
          item_id: defaultItem.id,
          year_group: '1st Year',
          quantity: parseInt(year1)
        });
      }
      if (parseInt(year2) > 0) {
        items.push({
          item_id: defaultItem.id,
          year_group: '2nd Year',
          quantity: parseInt(year2)
        });
      }
      if (s3 > 0 && parseInt(year3) > 0) {
        items.push({
          item_id: defaultItem.id,
          year_group: '3rd Year',
          quantity: parseInt(year3)
        });
      }

      const payload = {
        demand_date: demandDate,
        demand_time: demandTime,
        purpose: `${demandPrefix} DEMAND - ${venue}`,
        items: items
      };

      const res = await fetch('/api/demands', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit demand.');

      // Broadcast instant local cross-window notification
      try {
        window.dispatchEvent(new CustomEvent('demand-status-changed', { detail: data }));
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
          const syncChan = new BroadcastChannel('ncc_demands_sync');
          syncChan.postMessage({ type: 'DEMAND_UPDATED', payload: data });
          syncChan.close();
        }
      } catch (e) {
        console.warn('Cross-tab broadcast warning:', e);
      }

      // Refresh data and reset to vacancy
      if (instDetails) {
        const y1 = instDetails.strength_1st_year ?? 0;
        const y2 = instDetails.strength_2nd_year ?? 0;
        const y3 = Number(instDetails.strength_3rd_year || 0) > 0 ? (instDetails.strength_3rd_year ?? 0) : 0;
        setYear1(y1);
        setYear2(y2);
        setYear3(y3);
        setTotalDemanded(y1 + y2 + y3);
      }
      fetchData();
      alert(`Demand initiated successfully!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClear = () => {
    const y1 = instDetails?.strength_1st_year ?? 0;
    const y2 = instDetails?.strength_2nd_year ?? 0;
    const y3 = Number(instDetails?.strength_3rd_year || 0) > 0 ? (instDetails?.strength_3rd_year ?? 0) : 0;
    setYear1(y1);
    setYear2(y2);
    setYear3(y3);
    setTotalDemanded(y1 + y2 + y3);
    setDemandDate(new Date().toISOString().split('T')[0]);
    setDemandTime('08:00');
    setVenue(instDetails?.complete_address || instDetails?.institution_name || '');
    setError('');
    setEditDemandId(null);
  };

  const handleEditClick = (d) => {
    let y1 = 0, y2 = 0, y3 = 0;
    if (d.items && d.items.length > 0) {
      d.items.forEach(it => {
        if (it.year_group === '1st Year') y1 = parseInt(it.quantity) || 0;
        if (it.year_group === '2nd Year') y2 = parseInt(it.quantity) || 0;
        if (it.year_group === '3rd Year') y3 = parseInt(it.quantity) || 0;
      });
    } else {
      let total = parseInt(d.total_quantity) || 0;
      y1 = total;
    }
    
    setEditDemandData({
      id: d.id,
      demand_date: d.demand_date ? d.demand_date.split('T')[0] : new Date().toISOString().split('T')[0],
      demand_time: d.demand_time || '08:00',
      total_quantity: d.total_quantity || 0,
      y1, y2, y3
    });
  };

  const handleUpdateDemand = async (e) => {
    e.preventDefault();
    if (!editDemandData) return;

    // Weekly Cut-Off Enforcement for ANOs
    const cutoffCheck = validateDemandCutoff(editDemandData.demand_date);
    if (!cutoffCheck.valid) {
      alert(cutoffCheck.error);
      return;
    }
    
    const totalQty = (parseInt(editDemandData.y1) || 0) + (parseInt(editDemandData.y2) || 0) + (parseInt(editDemandData.y3) || 0);
    const items = [
      { item_name: 'Refreshment Packet', quantity: parseInt(editDemandData.y1) || 0, year_group: '1st Year' },
      { item_name: 'Refreshment Packet', quantity: parseInt(editDemandData.y2) || 0, year_group: '2nd Year' },
      { item_name: 'Refreshment Packet', quantity: parseInt(editDemandData.y3) || 0, year_group: '3rd Year' }
    ].filter(i => i.quantity > 0);

    const payload = {
      demand_date: editDemandData.demand_date,
      demand_time: editDemandData.demand_time,
      total_packets: totalQty,
      items: items
    };

    try {
      const res = await fetch(`/api/demands/${editDemandData.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update demand.');

      setEditDemandData(null);
      fetchData();
      alert('Demand updated successfully!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id, demandNumber) => {
    if (window.confirm(`Are you sure you want to delete demand ${demandNumber || '#' + id}?`)) {
      try {
        const res = await fetch(`/api/demands/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to delete demand');
        }
        fetchData();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const indexOfLastItem = currentPage * (itemsPerPage === 'All' ? recentDemands.length || 1 : itemsPerPage);
  const indexOfFirstItem = indexOfLastItem - (itemsPerPage === 'All' ? recentDemands.length || 1 : itemsPerPage);
  const currentDemands = itemsPerPage === 'All' ? recentDemands : recentDemands.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = itemsPerPage === 'All' ? 1 : Math.ceil(recentDemands.length / itemsPerPage);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="relative h-16 w-16 flex items-center justify-center">
          {/* Outer Orange Clockwise */}
          <div className="absolute inset-0 rounded-full border-[4px] border-[#FF9933] border-t-transparent animate-spin"></div>
          
          {/* Middle White Still */}
          <div className="absolute inset-2 rounded-full border-[4px] border-white shadow-[0_0_8px_rgba(0,0,0,0.1)]"></div>
          
          {/* Inner Green Anti-clockwise */}
          <div 
            className="absolute inset-4 rounded-full border-[4px] border-[#138808] border-b-transparent animate-spin"
            style={{ animationDirection: 'reverse' }}
          ></div>
        </div>
      </div>
    );
  }

  return (
    <>
    {isMobileView ? (
      <div className="bg-white min-h-full flex flex-col">
        {/* Soft Translucent Tinted Header */}
        <div className="bg-gradient-to-r from-indigo-50/75 via-blue-50/70 to-sky-50/75 backdrop-blur-xs border-b border-indigo-200/60 px-3.5 py-2.5 text-slate-900 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-black leading-tight text-indigo-950 truncate" title={instDetails?.institution_name}>
              {instDetails?.institution_name || user?.name || 'Institution'}
            </h2>
            <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-indigo-700/85">
              <User className="w-3.5 h-3.5 text-indigo-500/80 shrink-0" />
              <span className="truncate">ANO: {instDetails?.ano_cto_name || user?.name || 'ANO'}</span>
            </div>
          </div>
        </div>

        {/* White Sheet Body */}
        <div className="flex-1 bg-white px-3.5 pt-2.5 pb-16 space-y-2.5">
          {/* Amber Cut-Off Notice Banner */}
          <div className="p-2.5 rounded-xl bg-amber-50/95 border border-amber-200/90 text-xs text-amber-950 space-y-1.5">
            <div className="flex items-center justify-between gap-1 font-black">
              <span className="inline-flex items-center gap-1 text-[10px] whitespace-nowrap shrink-0">
                <AlertCircle className="w-3 h-3 text-amber-600 shrink-0" />
                WEEKLY CUT-OFF NOTICE
              </span>
              <span className="font-mono text-[8.5px] bg-amber-200/70 text-amber-950 px-1.5 py-0.5 rounded border border-amber-300 whitespace-nowrap shrink-0">
                {cutoffInfo.badgeText || `${cutoffSettings.cutoffDay} @ ${cutoffSettings.cutoffTime} Hrs`}
              </span>
            </div>
            <p className="text-[11px] leading-snug text-amber-900/90 font-medium">
              {cutoffInfo.ruleText}
            </p>
            {cutoffSettings.enabled !== false && (
              <div className="pt-1 border-t border-amber-200/70 flex items-center justify-between text-[11px]">
                <span className="font-bold text-amber-900 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  Remaining Time
                </span>
                <span className={`font-mono font-black px-2 py-0.5 rounded border text-[11px] ${
                  cutoffInfo.isUrgent
                    ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                    : 'bg-white/90 text-amber-950 border-amber-300'
                }`}>
                  {cutoffInfo.countdownText}
                </span>
              </div>
            )}
            {cutoffSettings.notice && cutoffSettings.notice.trim() && (
              <div className="p-1.5 bg-white/90 rounded-lg border border-amber-300/80 text-[10px] text-amber-950 font-bold leading-tight">
                📢 {cutoffSettings.notice.trim()}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
              {/* Date & Time Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs space-y-2.5">
                {/* Compact Demand Type Toggle right above Date & Time */}
                <div className="bg-slate-100 p-0.5 rounded-lg grid grid-cols-2 gap-1 border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => handlePrefixChange('FIRST')}
                    className={`py-1.5 rounded-md text-[11px] font-black tracking-wide transition-all cursor-pointer ${
                      demandPrefix === 'FIRST'
                        ? 'bg-[#0f172a] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    FIRST DEMAND
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePrefixChange('SECOND')}
                    className={`py-1.5 rounded-md text-[11px] font-black tracking-wide transition-all cursor-pointer ${
                      demandPrefix === 'SECOND'
                        ? 'bg-[#0f172a] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    SECOND DEMAND
                  </button>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2 w-full">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-extrabold text-black uppercase tracking-wider">DATE</label>
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1 rounded">DD/MM/YYYY</span>
                    </div>
                    <CustomDateInput
                      value={demandDate}
                      min={earliestAllowedDate}
                      onChange={handleDateChange}
                      className="w-full min-w-0 max-w-full box-border pl-2.5 pr-7 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 shadow-xs transition-all"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-extrabold text-black uppercase tracking-wider">TIME</label>
                      <span className="text-[10px] font-bold text-black">12-Hr</span>
                    </div>
                    <div className="relative w-full overflow-hidden rounded-lg">
                      <input
                        type="time"
                        value={demandTime}
                        onChange={(e) => setDemandTime(e.target.value)}
                        className="w-full min-w-0 max-w-full box-border pl-2.5 pr-7 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-black focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 shadow-xs transition-all [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-7 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                      />
                      <Clock className="w-3.5 h-3.5 text-black absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {cutoffWarning && (
                  <div className="p-2 bg-rose-50 border border-rose-200 rounded-xl text-[11px] font-bold text-rose-700 flex items-start gap-1.5 leading-tight">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>{cutoffWarning}</span>
                  </div>
                )}

                <div className="bg-slate-50 rounded-xl p-2 border border-slate-200/70 grid grid-cols-3 gap-1 text-center">
                  <div>
                    <span className="block text-[10px] font-bold text-black uppercase">Sanctioned</span>
                    <span className="text-xs font-black text-black">{totalSanctioned}</span>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="block text-[10px] font-bold text-black uppercase">Auth Quota</span>
                    <span className="text-xs font-black text-black">{annualQuota.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-black uppercase">Consumed / Rem</span>
                    <span className="text-xs font-black text-indigo-700 font-mono">{consumedQuota.toLocaleString()} / {remainingQuota.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Cadet Attendance Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs space-y-2.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black text-black uppercase tracking-wide">Cadet Attendance</label>
                  <button
                    type="button"
                    onClick={() => {
                      setYear1(s1);
                      setYear2(s2);
                      setYear3(s3 > 0 ? s3 : 0);
                      setTotalDemanded(s1 + s2 + (s3 > 0 ? s3 : 0));
                    }}
                    className="text-[11px] font-extrabold text-emerald-700 bg-white border border-emerald-300 hover:bg-emerald-50 px-2.5 py-1 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Fill Vacancy
                  </button>
                </div>

                <div className={`grid ${s3 > 0 ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
                  {[
                    { label: '1ST YR', vac: s1, val: year1, setVal: (v) => { setYear1(v); setTotalDemanded((parseInt(v) || 0) + (parseInt(year2) || 0) + (s3 > 0 ? (parseInt(year3) || 0) : 0)); } },
                    { label: '2ND YR', vac: s2, val: year2, setVal: (v) => { setYear2(v); setTotalDemanded((parseInt(year1) || 0) + (parseInt(v) || 0) + (s3 > 0 ? (parseInt(year3) || 0) : 0)); } },
                    ...(s3 > 0 ? [{ label: '3RD YR', vac: s3, val: year3, setVal: (v) => { setYear3(v); setTotalDemanded((parseInt(year1) || 0) + (parseInt(year2) || 0) + (parseInt(v) || 0)); } }] : [])
                  ].map((yr) => {
                    const num = parseInt(yr.val) || 0;
                    return (
                      <div key={yr.label} className="bg-slate-50 p-2 rounded-xl border border-slate-200/80">
                        <div className="flex justify-between items-center mb-1.5">
                          <label className="text-[10px] font-black text-black">{yr.label}</label>
                          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-1 rounded">Vac: {yr.vac}</span>
                        </div>
                        <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xs">
                          <button
                            type="button"
                            disabled={num <= 0}
                            onClick={() => yr.setVal(Math.max(0, num - 1))}
                            className="w-7 h-7 flex items-center justify-center text-sm font-black text-black hover:bg-slate-100 active:bg-slate-200 disabled:opacity-35 transition-colors cursor-pointer select-none shrink-0"
                            aria-label={`Decrease ${yr.label}`}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min="0"
                            max={yr.vac}
                            value={yr.val}
                            onChange={(e) => yr.setVal(e.target.value)}
                            className="w-full min-w-0 py-1 bg-transparent text-sm font-black text-black text-center focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            disabled={num >= yr.vac}
                            onClick={() => yr.setVal(Math.min(yr.vac, num + 1))}
                            className="w-7 h-7 flex items-center justify-center text-sm font-black text-emerald-700 hover:bg-emerald-50 active:bg-emerald-100 disabled:opacity-35 transition-colors cursor-pointer select-none shrink-0"
                            aria-label={`Increase ${yr.label}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Summary Strip */}
                <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/80 grid grid-cols-12 items-center gap-1.5">
                  <div className="col-span-5">
                    <span className="block text-[10px] font-black text-black uppercase">TOTAL QTY</span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <div className="flex items-center bg-white border border-slate-300 rounded-md overflow-hidden">
                        <button
                          type="button"
                          disabled={(parseInt(totalDemanded) || 0) <= 0}
                          onClick={() => handleTotalDemandedChange(String(Math.max(0, (parseInt(totalDemanded) || 0) - 1)))}
                          className="w-6 h-6 flex items-center justify-center text-xs font-black text-black hover:bg-slate-100 active:bg-slate-200 disabled:opacity-35 cursor-pointer select-none"
                          aria-label="Decrease Total Qty"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min="0"
                          max={totalSanctioned}
                          value={totalDemanded}
                          onChange={(e) => handleTotalDemandedChange(e.target.value)}
                          className="w-9 py-0.5 bg-transparent text-xs font-black text-black text-center focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                          type="button"
                          disabled={(parseInt(totalDemanded) || 0) >= totalSanctioned}
                          onClick={() => handleTotalDemandedChange(String(Math.min(totalSanctioned, (parseInt(totalDemanded) || 0) + 1)))}
                          className="w-6 h-6 flex items-center justify-center text-xs font-black text-emerald-700 hover:bg-emerald-50 active:bg-emerald-100 disabled:opacity-35 cursor-pointer select-none"
                          aria-label="Increase Total Qty"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[11px] font-bold text-black">Pkts</span>
                    </div>
                  </div>
                  <div className="col-span-4 border-l border-slate-200 pl-2">
                    <span className="block text-[10px] font-black text-black uppercase">TOTAL AMT</span>
                    <div className="text-sm font-black text-emerald-700 font-mono">
                      ₹{demandTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div className="col-span-3 border-l border-slate-200 pl-2 text-right">
                    <span className="block text-[10px] font-black text-black uppercase">PER PKT</span>
                    <div className="text-xs font-black text-black font-mono">₹{perPacketPrice.toFixed(2)}</div>
                  </div>
                </div>
              </div>

              {error && <div className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl">{error}</div>}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition-all disabled:opacity-70 cursor-pointer"
                >
                  {submitting ? 'Processing...' : 'PLACE DEMAND +'}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  CLEAR
                </button>
              </div>
            </form>
        </div>
      </div>
    ) : (
    <div className="space-y-3 pb-4 flex flex-col min-h-[calc(100vh-6.5rem)]">

      {/* 4 Summary Cards - Ultra Compact Single Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 shrink-0">
        {/* Total Packets */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-2.5 sm:p-3 text-white shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[9px] font-black tracking-wider text-indigo-100 uppercase">TOTAL PACKETS</div>
            <div className="text-lg sm:text-xl font-black mt-0.5">{(consumedQuota || 0).toLocaleString('en-IN')}</div>
          </div>
          <div className="p-2 bg-white/20 rounded-lg">
            <Coffee className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Total Cost */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[9px] font-black tracking-wider text-slate-400 uppercase">TOTAL COST</div>
            <div className="text-lg sm:text-xl font-black text-slate-800 mt-0.5 font-mono">₹{(totalCost || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</div>
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <IndianRupee className="w-4 h-4" />
          </div>
        </div>

        {/* Total Entries */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-[9px] font-black tracking-wider text-slate-400 uppercase">TOTAL ENTRIES</div>
            <div className="text-lg sm:text-xl font-black text-slate-800 mt-0.5">{recentDemands.length}</div>
          </div>
          <div className="p-2 bg-amber-50 text-amber-500 rounded-lg">
            <History className="w-4 h-4" />
          </div>
        </div>

        {/* Institution Profile */}
        <div className="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="text-[9px] font-black tracking-wider text-fuchsia-500 uppercase">PROFILE</div>
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500">
              <span>1st: <strong className="text-slate-700">{instDetails?.strength_1st_year || 0}</strong></span>
              <span>2nd: <strong className="text-slate-700">{instDetails?.strength_2nd_year || 0}</strong></span>
              {s3 > 0 && <span>3rd: <strong className="text-slate-700">{instDetails?.strength_3rd_year || 0}</strong></span>}
            </div>
          </div>
          <div className="mt-0.5 flex flex-col gap-0.5 min-w-0">
            <div className="font-extrabold text-slate-900 text-xs truncate" title={instDetails?.institution_name}>
              {instDetails?.institution_name || 'Loading...'}
            </div>
            <div className="text-[10px] font-bold text-indigo-600 truncate flex items-center gap-1">
              <span className="bg-indigo-50 border border-indigo-100 px-1.5 py-0.2 rounded text-[9px] text-indigo-700 font-black">
                ANO: {instDetails?.ano_cto_name || user?.name || 'N/A'}
              </span>
              {(instDetails?.contact_number || instDetails?.ano_mobile || instDetails?.phone) && (
                <span className="text-[9px] text-slate-400 font-medium">
                  • {instDetails?.contact_number || instDetails?.ano_mobile || instDetails?.phone}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form (Left) & Table (Right) - Full Viewport Vertical Justification */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 sm:gap-4 items-stretch flex-1">
        
        {/* LEFT COLUMN: COMPACT NEW ENTRY FORM */}
        <div className="xl:col-span-3 bg-white rounded-xl border border-slate-200/80 shadow-sm p-4 sm:p-5 flex flex-col justify-between h-full min-h-[700px]">
          <div className="flex items-center gap-2 mb-2 shrink-0">
            <div className="w-2 h-4 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
            <h2 className="text-xs sm:text-sm font-black tracking-wider text-slate-900 uppercase">NEW DEMAND ENTRY</h2>
          </div>

          {/* Weekly Cut-off Notice Banner */}
          <div className="mb-2 p-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/90 text-[10px] text-amber-900 space-y-1.5 shrink-0 shadow-2xs">
            <div className="flex items-center justify-between font-black text-amber-900">
              <span className="flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                WEEKLY CUT-OFF NOTICE
              </span>
              <span className="font-mono text-[9px] bg-amber-200/70 text-amber-950 font-bold px-1.5 py-0.2 rounded border border-amber-300">
                {cutoffInfo.badgeText || `${cutoffSettings.cutoffDay} @ ${cutoffSettings.cutoffTime} Hrs`}
              </span>
            </div>
            <p className="leading-tight text-amber-900/90 font-medium">
              {cutoffInfo.ruleText}
            </p>
            {cutoffSettings.notice && cutoffSettings.notice.trim() && (
              <div className="p-1.5 bg-white/90 rounded border border-amber-300/80 text-[9px] text-amber-950 font-bold leading-tight">
                📢 {cutoffSettings.notice.trim()}
              </div>
            )}
            <div className="pt-1 border-t border-amber-200/70 flex items-center justify-between text-[9px] text-amber-800 font-semibold">
              <span>Remaining Time:</span>
              <span className={`font-mono font-black px-1.5 py-0.2 rounded border ${
                cutoffInfo.isUrgent
                  ? 'bg-rose-100 text-rose-800 border-rose-300'
                  : 'bg-white/90 text-amber-950 border-amber-300'
              }`}>
                {cutoffInfo.countdownText}
              </span>
            </div>
            <div className="pt-0.5 flex items-center justify-between text-[9px] text-amber-800 font-semibold">
              <span>System Time:</span>
              <span className="font-mono font-bold text-amber-950">{cutoffInfo.currentFormatted}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between gap-2.5">
            <div className="flex-1 flex flex-col justify-between gap-2">
              {/* Institution Search */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">INSTITUTION</label>
                <div className="relative group">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                  <input 
                    type="text" 
                    value={instDetails?.institution_name || user?.name || ''}
                    readOnly
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-50/70 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Demand Prefix */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">DEMAND TYPE</label>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => handlePrefixChange('FIRST')}
                    className={`flex-1 py-1.5 text-xs font-black rounded-lg border transition-all ${demandPrefix === 'FIRST' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                  >
                    FIRST DEMAND
                  </button>
                  <button 
                    type="button"
                    onClick={() => handlePrefixChange('SECOND')}
                    className={`flex-1 py-1.5 text-xs font-black rounded-lg border transition-all ${demandPrefix === 'SECOND' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                  >
                    SECOND DEMAND
                  </button>
                </div>
              </div>

              {/* Date & Time (Strict DD/MM/YYYY) */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">DATE</label>
                    <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-1 py-0.2 rounded">DD/MM/YYYY</span>
                  </div>
                  <CustomDateInput 
                    value={demandDate}
                    min={earliestAllowedDate}
                    onChange={handleDateChange}
                  />
                  {cutoffWarning && (
                    <div className="mt-1 p-1.5 bg-rose-50 border border-rose-200 rounded-lg text-[9px] font-bold text-rose-700 flex items-start gap-1 leading-tight shadow-2xs">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{cutoffWarning}</span>
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">TIME</label>
                    <span className="text-[9px] font-bold text-slate-400">12-Hour</span>
                  </div>
                  <div className="relative group">
                    <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors pointer-events-none" />
                    <input 
                      type="time" 
                      value={demandTime}
                      onChange={(e) => setDemandTime(e.target.value)}
                      className="w-full pl-8 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Quota Strip - Compact 3-col info */}
              <div className="bg-slate-50 rounded-lg p-2 border border-slate-200/80 grid grid-cols-3 gap-1 text-center">
                <div>
                  <span className="block text-[9px] font-bold text-slate-400 uppercase">Sanctioned</span>
                  <span className="text-xs font-black text-slate-800">{totalSanctioned}</span>
                </div>
                <div className="border-x border-slate-200">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase">Auth Quota</span>
                  <span className="text-xs font-black text-slate-800">{annualQuota.toLocaleString()}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold text-slate-400 uppercase">Consumed / Rem</span>
                  <span className="text-xs font-black text-indigo-600 font-mono">{consumedQuota.toLocaleString()} / {remainingQuota.toLocaleString()}</span>
                </div>
              </div>

              {/* Year Inputs */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">CADET ATTENDANCE</label>
                  <button
                    type="button"
                    onClick={() => {
                      setYear1(s1);
                      setYear2(s2);
                      setYear3(s3 > 0 ? s3 : 0);
                      setTotalDemanded(s1 + s2 + (s3 > 0 ? s3 : 0));
                    }}
                    className="text-[9px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-1.5 py-0.5 rounded transition-colors inline-flex items-center gap-1"
                    title="Auto-fill quantities directly from sanctioned cadet vacancy"
                  >
                    <RefreshCw className="w-2.5 h-2.5" /> Fill Vacancy
                  </button>
                </div>
                <div className={`grid ${s3 > 0 ? 'grid-cols-3' : 'grid-cols-2'} gap-1.5`}>
                  <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="text-[9px] font-black text-slate-500">1ST YR</label>
                      <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-1 rounded">Vac: {s1}</span>
                    </div>
                    <input 
                      type="number" 
                      min="0" 
                      max={s1}
                      value={year1}
                      onChange={(e) => {
                        const val = e.target.value;
                        setYear1(val);
                        setTotalDemanded((parseInt(val) || 0) + (parseInt(year2) || 0) + (s3 > 0 ? (parseInt(year3) || 0) : 0));
                      }}
                      className="w-full px-1 py-1 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-center mb-0.5">
                      <label className="text-[9px] font-black text-slate-500">2ND YR</label>
                      <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-1 rounded">Vac: {s2}</span>
                    </div>
                    <input 
                      type="number" 
                      min="0" 
                      max={s2}
                      value={year2}
                      onChange={(e) => {
                        const val = e.target.value;
                        setYear2(val);
                        setTotalDemanded((parseInt(year1) || 0) + (parseInt(val) || 0) + (s3 > 0 ? (parseInt(year3) || 0) : 0));
                      }}
                      className="w-full px-1 py-1 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {s3 > 0 && (
                    <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                      <div className="flex justify-between items-center mb-0.5">
                        <label className="text-[9px] font-black text-slate-500">3RD YR</label>
                        <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-1 rounded">Vac: {s3}</span>
                      </div>
                      <input 
                        type="number" 
                        min="0" 
                        max={s3}
                        value={year3}
                        onChange={(e) => {
                          const val = e.target.value;
                          setYear3(val);
                          setTotalDemanded((parseInt(year1) || 0) + (parseInt(year2) || 0) + (parseInt(val) || 0));
                        }}
                        className="w-full px-1 py-1 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Live Demand Summary: Ultra Compact single-row */}
              <div className="bg-gradient-to-br from-indigo-50/70 to-purple-50/50 rounded-lg p-2 border border-indigo-100/90 shadow-2xs">
                <div className="grid grid-cols-12 items-center gap-1.5">
                  {/* 1. TOTAL QTY */}
                  <div className="col-span-4">
                    <label className="block text-[9px] font-black text-slate-500 uppercase tracking-wider mb-0.5 truncate">
                      TOTAL QTY
                    </label>
                    <div className="flex items-center gap-1">
                      <input 
                        type="number" 
                        min="0" 
                        max={totalSanctioned}
                        value={totalDemanded}
                        onChange={(e) => handleTotalDemandedChange(e.target.value)}
                        className="w-14 px-1 py-0.5 bg-white border border-indigo-400 focus:border-indigo-600 rounded-md text-sm font-black text-indigo-700 text-center focus:outline-none"
                        title="Edit total demanded packets directly"
                      />
                      <span className="text-[10px] font-bold text-slate-500">Pkts</span>
                    </div>
                  </div>

                  {/* 2. TOTAL AMOUNT */}
                  <div className="col-span-4 border-l border-indigo-100 pl-1.5">
                    <label className="block text-[9px] font-black text-slate-500 uppercase tracking-wider mb-0.5 truncate">
                      TOTAL AMOUNT
                    </label>
                    <div className="text-xs sm:text-sm font-black text-emerald-600 truncate font-mono">
                      ₹{demandTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>

                  {/* 3. PER PKT AMOUNT */}
                  <div className="col-span-4 border-l border-indigo-100 pl-1.5 text-right">
                    <label className="block text-[9px] font-black text-slate-500 uppercase tracking-wider mb-0.5 truncate" title="Per Packet Amount Including GST">
                      PER PKT
                    </label>
                    <div className="text-xs font-black text-slate-800 font-mono">
                      ₹{perPacketPrice.toFixed(2)}
                    </div>
                    <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200 inline-block">
                      INCL. GST
                    </span>
                  </div>
                </div>
              </div>

              {/* Training Venue */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                  TRAINING VENUE (COMPLETE ADDRESS)
                </label>
                <div className="relative group">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                  <input 
                    type="text" 
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Enter complete address..."
                    className="w-full pl-8 pr-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {error && <div className="text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-100 p-2 rounded-lg shrink-0">{error}</div>}

            {/* Buttons */}
            <div className="flex gap-2 pt-2 shrink-0">
              <button 
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg text-xs font-black uppercase tracking-wider shadow-sm transition-all disabled:opacity-70 cursor-pointer"
              >
                {submitting ? 'Processing...' : 'PLACE DEMAND'}
              </button>
              <button 
                type="button"
                onClick={handleClear}
                className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                CLEAR
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: REFRESHMENT DEMAND HISTORY */}
        <div className="xl:col-span-9 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col h-full min-h-[520px]">
          <div className="p-3 sm:p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50 shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-50 rounded-lg">
                <History className="w-4 h-4 text-indigo-600" />
              </div>
              <h2 className="text-xs sm:text-sm font-black tracking-wider text-slate-900 uppercase">DEMAND HISTORY</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                LIVE AUTO-UPDATE
              </span>
              <button onClick={() => window.print()} className="p-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg transition-all shadow-xs cursor-pointer" title="Print Demand History">
                <Printer className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto p-3">
            <table className="w-full text-left text-sm border-separate border-spacing-y-2">
              <thead>
                <tr>
                  <th className="pl-6 pr-2 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">
                    <input type="checkbox" className="rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  </th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">NO</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">DATE & TIME</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">TYPE</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">INSTITUTION</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">ANO/UNIT</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">STATUS</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">PKTS</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest">RATE</th>
                  <th className="px-3 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest text-right">COST</th>
                  <th className="pr-6 pl-2 py-4 font-black text-slate-400 text-[10px] uppercase tracking-widest text-center">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {currentDemands.length === 0 ? (
                  <tr>
                    <td colSpan="11" className="py-28 text-center text-slate-400 font-bold bg-slate-50/50 rounded-2xl">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <History className="w-8 h-8 text-slate-300 stroke-[1.5]" />
                        <span className="text-sm font-semibold text-slate-400">No demands found.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  currentDemands.map((dem, idx) => (
                    <tr 
                      key={dem.id} 
                      className="group hover:bg-orange-50/60 transition-colors"
                    >
                      <td className="pl-6 pr-2 py-4 rounded-l-2xl">
                        <input type="checkbox" className="rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 transition-colors" />
                      </td>
                      <td className="px-3 py-4 font-bold text-slate-500 text-xs">#{indexOfFirstItem + idx + 1}</td>
                      <td className="px-3 py-4">
                        <div className="font-black text-slate-800 tracking-tight text-xs">{formatDMY(dem.demand_date)}</div>
                        <div className="text-[10px] font-bold text-slate-400 mt-0.5 tracking-wider">{formatTimeDisplay(dem.demand_time, dem.created_at)}</div>
                      </td>
                      <td className="px-3 py-4">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold inline-block ${
                          dem.demand_type === 'UNIT_DIRECT' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {dem.demand_type === 'UNIT_DIRECT' ? 'UNIT DIRECT' : 'INSTITUTE'}
                        </span>
                      </td>
                      <td className="px-3 py-4">
                        <div className="font-bold text-slate-800 uppercase text-xs">{instDetails?.institution_name || dem.institution_name || 'INSTITUTION'}</div>
                      </td>
                      <td className="px-3 py-4">
                        <div className="font-bold text-slate-600 uppercase text-[10px] bg-slate-100 px-2 py-1 rounded-md inline-block">
                          {dem.demand_type === 'UNIT_DIRECT' || !dem.ano_cto_name || /^\d+$/.test(String(dem.ano_cto_name).trim())
                            ? 'UNIT ADM'
                            : (dem.ano_cto_name || instDetails?.ano_cto_name || user?.name)}
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex flex-col gap-1 items-start">
                          <StatusBadge status={dem.status} deliveryStatus={dem.delivery_status} demand={dem} onClick={(e) => { e.stopPropagation(); setSelectedDemand(dem); }} />
                          {dem.delivery_partner_name && dem.delivery_status !== 'DELIVERED' && (
                            <span className="text-[10px] font-bold text-slate-500">
                              Handler: {dem.delivery_partner_name}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <div className="font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg inline-block">{dem.total_quantity || 0}</div>
                      </td>
                      <td className="px-3 py-4 font-bold text-slate-500 text-xs">
                        ₹{dem.total_quantity ? (dem.total_amount / dem.total_quantity).toFixed(2) : '0.00'}
                      </td>
                      <td className="px-3 py-4 font-black text-emerald-600 text-right">
                        ₹{(dem.total_amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="pr-6 pl-2 py-4 text-center rounded-r-2xl">
                        <div className="flex items-center justify-center gap-2">
                          {(dem.status === 'PENDING' || dem.status === 'SUBMITTED' || dem.status === 'APPROVED') && (
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); handleEditClick(dem); }}
                              className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 border border-indigo-200 shadow-2xs transition-all cursor-pointer"
                              title="Edit Demand"
                            >
                              <FileEdit className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setSelectedDemand(dem); }}
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 border border-blue-200 shadow-2xs transition-all cursor-pointer"
                            title="Live Tracker / View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleDelete(dem.id, dem.demand_number); }}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 border border-rose-200 shadow-2xs transition-all cursor-pointer"
                            title="Delete Demand"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )))}
                </tbody>
            </table>
          </div>

          {recentDemands.length > 0 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50 mt-auto">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Show:</span>
                <select 
                  value={itemsPerPage} 
                  onChange={(e) => {
                    setItemsPerPage(e.target.value === 'All' ? 'All' : Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={30}>30</option>
                  <option value="All">All</option>
                </select>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">entries</span>
              </div>
              
              {itemsPerPage !== 'All' && totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="p-1 rounded bg-white border border-slate-200 text-slate-600 disabled:opacity-50 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-slate-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1 rounded bg-white border border-slate-200 text-slate-600 disabled:opacity-50 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
    )}
      <DemandDetailSidePanel 
        demand={selectedDemand} 
        onClose={() => setSelectedDemand(null)} 
        token={token} 
      />

      {/* EDIT DEMAND MODAL */}
      {editDemandData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border border-slate-200" onClick={e => e.stopPropagation()}>
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-black text-slate-800 text-sm flex items-center gap-2 uppercase tracking-wider">
                <FileEdit className="w-4 h-4 text-indigo-600" />
                Edit Demand
              </h3>
              <button onClick={() => setEditDemandData(null)} className="p-1 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleUpdateDemand} className="p-5 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">DATE</label>
                  <CustomDateInput 
                    value={editDemandData.demand_date}
                    onChange={(val) => setEditDemandData({...editDemandData, demand_date: val})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">TIME</label>
                  <div className="relative group">
                    <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input 
                      type="time" 
                      value={editDemandData.demand_time}
                      onChange={(e) => setEditDemandData({...editDemandData, demand_time: e.target.value})}
                      className="w-full pl-8 pr-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">QUANTITY DISTRIBUTION</label>
                <div className={`grid ${s3 > 0 ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                    <label className="text-[9px] font-black text-slate-500 block mb-1">1ST YR</label>
                    <input 
                      type="number" min="0" max={s1}
                      value={editDemandData.y1}
                      onChange={(e) => setEditDemandData({...editDemandData, y1: e.target.value})}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                    <label className="text-[9px] font-black text-slate-500 block mb-1">2ND YR</label>
                    <input 
                      type="number" min="0" max={s2}
                      value={editDemandData.y2}
                      onChange={(e) => setEditDemandData({...editDemandData, y2: e.target.value})}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  {s3 > 0 && (
                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                      <label className="text-[9px] font-black text-slate-500 block mb-1">3RD YR</label>
                      <input 
                        type="number" min="0" max={s3}
                        value={editDemandData.y3}
                        onChange={(e) => setEditDemandData({...editDemandData, y3: e.target.value})}
                        className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-xs font-black text-slate-800 text-center focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button 
                  type="submit"
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
                >
                  SAVE CHANGES
                </button>
                <button 
                  type="button"
                  onClick={() => setEditDemandData(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
