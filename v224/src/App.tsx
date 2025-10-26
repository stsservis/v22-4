import { StatusBar } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ServiceListView from './components/ServiceListView';
import ServiceForm from './components/ServiceForm';
import Notes from './components/Notes';
import Reports from './components/Reports';
import Backup from './components/Backup';
import ServiceDetail from './components/ServiceDetail';
import Dashboard from './components/Dashboard';
import SettingsPanel from './components/SettingsPanel';
import { ServiceRecord } from './types';
import { saveServiceOrder, applySavedOrder, generateId, formatPhoneNumberForStorage } from './utils/helpers.tsx';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

function App() {
// Status bar'ı gizle
  useEffect(() => {
    const hideStatusBar = async () => {
      if (Capacitor.isNativePlatform()) {
        try {
          await StatusBar.hide();
        } catch (error) {
          console.error('Status bar gizlenemedi:', error);
        }
      }
    };
    
    hideStatusBar();
  }, []);
  const [page, setPage] = useState(() => {
    try {
      const lastPage = localStorage.getItem('sts_last_page');
      return lastPage || 'dashboard';
    } catch (error) {
      console.error('Failed to load last page from localStorage:', error);
      return 'dashboard';
    }
  });
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceRecord | undefined>(undefined);
  const [missingParts, setMissingParts] = useState<string[]>([]);
  const [viewingService, setViewingService] = useState<ServiceRecord | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'workshop' | 'completed'>(() => {
    try {
      const savedStatusFilter = localStorage.getItem('sts_status_filter');
      return (savedStatusFilter as 'all' | 'ongoing' | 'workshop' | 'completed') || 'all';
    } catch (error) {
      console.error('Failed to load status filter from localStorage:', error);
      return 'all';
    }
  });
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [gradientColors, setGradientColors] = useState({ color1: '#2f3d4b', color2: '#1a202c' });
  const [overlayColor, setOverlayColor] = useState('#000000');
  const [overlayOpacity, setOverlayOpacity] = useState(0.3);
  const [gradientDirection, setGradientDirection] = useState('135deg');
  const [textureUrl, setTextureUrl] = useState('');
  const [textureOpacity, setTextureOpacity] = useState(0.1);
  const [textureCacheBuster, setTextureCacheBuster] = useState('');
  const [enableGlows, setEnableGlows] = useState(true);
  const [glowOpacity, setGlowOpacity] = useState(0.11);
  const [enablePulsingCircles, setEnablePulsingCircles] = useState(true);
  const [pulsingCircleOpacity, setPulsingCircleOpacity] = useState(0.25);
  const [animationSpeed, setAnimationSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [enableFloatingDots, setEnableFloatingDots] = useState(true);
  const [floatingDotCount, setFloatingDotCount] = useState(8);
  const [floatingDotOpacity, setFloatingDotOpacity] = useState(0.15);
  const [floatingDotSpeed, setFloatingDotSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [floatingDotColor, setFloatingDotColor] = useState('#ffffff');
  const [pulsingCircleCount, setPulsingCircleCount] = useState(5);
  const [pulsingCircleColor, setPulsingCircleColor] = useState('#ffffff');
  const [enableGradientAnimation, setEnableGradientAnimation] = useState(false);
  const [textureBackgroundSize, setTextureBackgroundSize] = useState('cover');
  const [textureBackgroundRepeat, setTextureBackgroundRepeat] = useState('no-repeat');
  const [statusBarColor, setStatusBarColor] = useState('#2f3d4b');
  const [statusBarOpacity, setStatusBarOpacity] = useState(1.0);
  const [navigationBarColor, setNavigationBarColor] = useState('#2f3d4b');
  const [navigationBarOpacity, setNavigationBarOpacity] = useState(1.0);

  // Ref for the main scrollable container
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    loadData();
    loadThemeSettings();
  }, []);

  React.useEffect(() => {
    const rgbaToHex = (color: string, opacity: number): string => {
      let hex = color.replace('#', '');
      if (hex.length === 3) {
        hex = hex.split('').map(c => c + c).join('');
      }

      const a = Math.round(opacity * 255);

      if (opacity === 1) {
        return `#${hex}`;
      }

      return `#${hex}${a.toString(16).padStart(2, '0')}`;
    };

    const statusBarHex = rgbaToHex(statusBarColor, statusBarOpacity);
    const navigationBarHex = rgbaToHex(navigationBarColor, navigationBarOpacity);

    let themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeColorMeta) {
      themeColorMeta = document.createElement('meta');
      themeColorMeta.setAttribute('name', 'theme-color');
      document.head.appendChild(themeColorMeta);
    }
    themeColorMeta.setAttribute('content', navigationBarHex);

    const appleStatusBarMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (appleStatusBarMeta) {
      appleStatusBarMeta.setAttribute('content', statusBarOpacity < 0.9 ? 'black-translucent' : 'default');
    }

    let msNavButtonMeta = document.querySelector('meta[name="msapplication-navbutton-color"]');
    if (!msNavButtonMeta) {
      msNavButtonMeta = document.createElement('meta');
      msNavButtonMeta.setAttribute('name', 'msapplication-navbutton-color');
      document.head.appendChild(msNavButtonMeta);
    }
    msNavButtonMeta.setAttribute('content', navigationBarHex);

    document.documentElement.style.setProperty('--status-bar-color', statusBarHex);
    document.documentElement.style.setProperty('--navigation-bar-color', navigationBarHex);
    document.documentElement.style.setProperty('--status-bar-opacity', statusBarOpacity.toString());
    document.documentElement.style.setProperty('--navigation-bar-opacity', navigationBarOpacity.toString());
  }, [statusBarColor, statusBarOpacity, navigationBarColor, navigationBarOpacity]);

  const loadThemeSettings = () => {
    try {
    const savedGradient = localStorage.getItem('sts_gradient_colors');
    const savedOverlayColor = localStorage.getItem('sts_overlay_color');
    const savedOverlayOpacity = localStorage.getItem('sts_overlay_opacity');

    if (savedGradient) {
      const parsedGradient = JSON.parse(savedGradient);
      setGradientColors(parsedGradient);
    }

    if (savedOverlayColor) {
      setOverlayColor(savedOverlayColor);
    }

    if (savedOverlayOpacity) {
      setOverlayOpacity(parseFloat(savedOverlayOpacity));
    }

    const savedGradientDirection = localStorage.getItem('sts_gradient_direction');
    if (savedGradientDirection) {
      setGradientDirection(savedGradientDirection);
    }

    const savedTextureOpacity = localStorage.getItem('sts_texture_opacity');
    if (savedTextureOpacity) {
      setTextureOpacity(parseFloat(savedTextureOpacity));
    }

    const savedTextureBackgroundSize = localStorage.getItem('sts_texture_background_size');
    if (savedTextureBackgroundSize) {
      setTextureBackgroundSize(savedTextureBackgroundSize);
    }

    const savedTextureBackgroundRepeat = localStorage.getItem('sts_texture_background_repeat');
    if (savedTextureBackgroundRepeat) {
      setTextureBackgroundRepeat(savedTextureBackgroundRepeat);
    }

    const savedEnableGlows = localStorage.getItem('sts_enable_glows');
    if (savedEnableGlows !== null) {
      setEnableGlows(JSON.parse(savedEnableGlows));
    }

    const savedGlowOpacity = localStorage.getItem('sts_glow_opacity');
    if (savedGlowOpacity) {
      setGlowOpacity(parseFloat(savedGlowOpacity));
    }

    const savedEnablePulsingCircles = localStorage.getItem('sts_enable_pulsing_circles');
    if (savedEnablePulsingCircles !== null) {
      setEnablePulsingCircles(JSON.parse(savedEnablePulsingCircles));
    }

    const savedPulsingCircleOpacity = localStorage.getItem('sts_pulsing_circle_opacity');
    if (savedPulsingCircleOpacity) {
      setPulsingCircleOpacity(parseFloat(savedPulsingCircleOpacity));
    }

    const savedAnimationSpeed = localStorage.getItem('sts_animation_speed');
    if (savedAnimationSpeed) {
      setAnimationSpeed(savedAnimationSpeed as 'slow' | 'normal' | 'fast');
    }

    const savedEnableFloatingDots = localStorage.getItem('sts_enable_floating_dots');
    if (savedEnableFloatingDots !== null) {
      setEnableFloatingDots(JSON.parse(savedEnableFloatingDots));
    } else {
      setEnableFloatingDots(true);
    }

    const savedFloatingDotCount = localStorage.getItem('sts_floating_dot_count');
    if (savedFloatingDotCount) {
      setFloatingDotCount(parseInt(savedFloatingDotCount));
    }

    const savedFloatingDotOpacity = localStorage.getItem('sts_floating_dot_opacity');
    if (savedFloatingDotOpacity) {
      setFloatingDotOpacity(parseFloat(savedFloatingDotOpacity));
    }

    const savedFloatingDotSpeed = localStorage.getItem('sts_floating_dot_speed');
    if (savedFloatingDotSpeed) {
      setFloatingDotSpeed(savedFloatingDotSpeed as 'slow' | 'normal' | 'fast');
    }

    const savedFloatingDotColor = localStorage.getItem('sts_floating_dot_color');
    if (savedFloatingDotColor) {
      setFloatingDotColor(savedFloatingDotColor);
    }

    const savedPulsingCircleCount = localStorage.getItem('sts_pulsing_circle_count');
    if (savedPulsingCircleCount) {
      setPulsingCircleCount(parseInt(savedPulsingCircleCount));
    }

    const savedPulsingCircleColor = localStorage.getItem('sts_pulsing_circle_color');
    if (savedPulsingCircleColor) {
      setPulsingCircleColor(savedPulsingCircleColor);
    }

    const savedEnableGradientAnimation = localStorage.getItem('sts_enable_gradient_animation');
    if (savedEnableGradientAnimation !== null) {
      setEnableGradientAnimation(JSON.parse(savedEnableGradientAnimation));
    }

    const savedStatusBarColor = localStorage.getItem('sts_status_bar_color');
    if (savedStatusBarColor) {
      setStatusBarColor(savedStatusBarColor);
    } else {
      setStatusBarColor(savedGradient ? JSON.parse(savedGradient).color1 : '#2f3d4b');
    }

    const savedStatusBarOpacity = localStorage.getItem('sts_status_bar_opacity');
    if (savedStatusBarOpacity) {
      setStatusBarOpacity(parseFloat(savedStatusBarOpacity));
    }

    const savedNavigationBarColor = localStorage.getItem('sts_navigation_bar_color');
    if (savedNavigationBarColor) {
      setNavigationBarColor(savedNavigationBarColor);
    } else {
      setNavigationBarColor(savedGradient ? JSON.parse(savedGradient).color1 : '#2f3d4b');
    }

    const savedNavigationBarOpacity = localStorage.getItem('sts_navigation_bar_opacity');
    if (savedNavigationBarOpacity) {
      setNavigationBarOpacity(parseFloat(savedNavigationBarOpacity));
    }
  } catch (error) {
    console.error('Failed to load theme settings:', error);
  }
};

  const loadData = () => {
    try {
      setLoading(true);
      loadServices();
      loadNotes();
      loadMissingParts();
    } catch (error) {
      console.error('❌ Failed to load data:', error);
      setError('Veriler yüklenirken hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const handleNavigate = (event: CustomEvent) => {
      setPage(event.detail);
      try {
        localStorage.setItem('sts_last_page', event.detail);
      } catch (error) {
        console.error('Failed to save last page to localStorage:', error);
      }
    };
    
    const handleAddNewService = () => {
      setSelectedService(undefined);
      setPage('newService');
      try {
        localStorage.setItem('sts_last_page', 'newService');
      } catch (error) {
        console.error('Failed to save last page to localStorage:', error);
      }
    };
    
    const handleOpenSettingsPanel = () => {
      setShowSettingsPanel(true);
    };
    
    window.addEventListener('navigate', handleNavigate as EventListener);
    window.addEventListener('addNewService', handleAddNewService as EventListener);
    window.addEventListener('openSettingsPanel', handleOpenSettingsPanel as EventListener);
    
    return () => {
      window.removeEventListener('navigate', handleNavigate as EventListener);
      window.removeEventListener('addNewService', handleAddNewService as EventListener);
      window.removeEventListener('openSettingsPanel', handleOpenSettingsPanel as EventListener);
    };
  }, []);

  const loadServices = () => {
    try {
      setError(null);
      const savedServices = localStorage.getItem('sts_services');
      const servicesData = savedServices ? JSON.parse(savedServices) : [];
      
      const migratedServices = servicesData.map((service: any) => ({
        ...service,
        customerPhone: formatPhoneNumberForStorage(service.customerPhone || service.phoneNumber || ''),
        rawCustomerPhoneInput: service.rawCustomerPhoneInput || service.customerPhone || service.phoneNumber || '',
        address: service.address || service.description || '',
        cost: service.cost || service.feeCollected || 0,
        createdAt: service.createdAt || service.date || new Date().toISOString(),
        updatedAt: service.updatedAt || new Date().toISOString(),
        deposit: service.deposit || 0,
        phoneNumber: service.phoneNumber || service.customerPhone || '',
        description: service.description || service.address || '',
        feeCollected: service.feeCollected || service.cost || 0,
        phoneNumberNote: service.phoneNumberNote || '',
        date: service.date || service.createdAt || new Date().toISOString().split('T')[0],
      }));
      
      const orderedServices = applySavedOrder(migratedServices);
      setServices(orderedServices);
    } catch (error) {
      console.error('❌ Failed to load services:', error);
      setError('Servisler yüklenirken hata oluştu.');
    }
  };

  const loadNotes = () => {
    try {
      const savedNotes = localStorage.getItem('sts_notes');
      const notesData = savedNotes ? JSON.parse(savedNotes) : [];
      setNotes(notesData);
    } catch (error) {
      console.error('❌ Failed to load notes from localStorage:', error);
    }
  };

  const loadMissingParts = () => {
    try {
      const savedParts = localStorage.getItem('sts_missing_parts');
      const partsData = savedParts ? JSON.parse(savedParts) : [];
      setMissingParts(partsData);
    } catch (error) {
      console.error('❌ Failed to load missing parts from localStorage:', error);
    }
  };

  const handleEditService = (service: ServiceRecord) => {
    setSelectedService(service);
    setPage('newService');
  };

  const handleDeleteService = (id: string) => {
    if (window.confirm('Bu servis kaydını silmek istediğinizden emin misiniz?')) {
      deleteService(id);
    }
  };

  const handleSaveService = (service: ServiceRecord) => {
    if (selectedService) {
      updateService(service);
    } else {
      createService(service);
    }
  };

  const navigateToPage = (newPage: string) => {
    setPage(newPage);
    try {
      localStorage.setItem('sts_last_page', newPage);
    } catch (error) {
      console.error('Failed to save last page to localStorage:', error);
    }
  };

  const handleReorderServices = (reorderedServices: ServiceRecord[]) => {
    setServices(reorderedServices);
    saveServiceOrder(reorderedServices);
    localStorage.setItem('sts_services', JSON.stringify(reorderedServices));
    setSelectedService(undefined);
  };

  const handleAddMissingPart = (missingPart: string) => {
    const updatedParts = [...missingParts, missingPart];
    setMissingParts(updatedParts);
    localStorage.setItem('sts_missing_parts', JSON.stringify(updatedParts));
  };

  const handleRemoveMissingPart = (index: number) => {
    const updatedParts = missingParts.filter((_, i) => i !== index);
    setMissingParts(updatedParts);
    localStorage.setItem('sts_missing_parts', JSON.stringify(updatedParts));
  };

  const handleViewService = (service: ServiceRecord) => {
    setViewingService(service);
  };

  const handleCloseServiceDetail = () => {
    setViewingService(null);
  };

  const handleEditFromDetail = (service: ServiceRecord) => {
    setSelectedService(service);
    setViewingService(null);
    navigateToPage('newService');
  };

  const handleStatusCardClick = (status: 'ongoing' | 'workshop' | 'completed') => {
    // Toggle functionality: if the same status is clicked, deselect it
    if (statusFilter === status) {
      setStatusFilter('all');
    } else {
      setStatusFilter(status);
    }
    try {
      const newFilter = statusFilter === status ? 'all' : status;
      localStorage.setItem('sts_status_filter', newFilter);
    } catch (error) {
      console.error('Failed to save status filter to localStorage:', error);
    }
  };

  const handleBackToAll = () => {
    setStatusFilter('all');
    try {
      localStorage.setItem('sts_status_filter', 'all');
    } catch (error) {
      console.error('Failed to save status filter to localStorage:', error);
    }
  };

  const createService = (service: ServiceRecord) => {
    try {
      setError(null);
      const newService = { 
        ...service, 
        id: service.id || generateId(),
        createdAt: service.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const updatedServices = [newService, ...services];
      setServices(updatedServices);
      localStorage.setItem('sts_services', JSON.stringify(updatedServices));
      saveServiceOrder(updatedServices);
      navigateToPage('dashboard');
    } catch (error) {
      console.error('❌ Failed to create service:', error);
      setError('Servis kaydı oluşturulurken hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const updateService = (service: ServiceRecord) => {
    try {
      setError(null);
      const updatedServices = services.map(s => 
        s.id === service.id 
          ? { ...service, updatedAt: new Date().toISOString() }
          : s
      );
      setServices(updatedServices);
      localStorage.setItem('sts_services', JSON.stringify(updatedServices));
      saveServiceOrder(updatedServices);
      navigateToPage('dashboard');
    } catch (error) {
      console.error('❌ Failed to update service:', error);
      setError('Servis kaydı güncellenirken hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const deleteService = (id: string) => {
    try {
      setError(null);
      const updatedServices = services.filter(s => s.id !== id);
      setServices(updatedServices);
      localStorage.setItem('sts_services', JSON.stringify(updatedServices));
    } catch (error) {
      console.error('❌ Failed to delete service:', error);
      setError('Servis kaydı silinirken hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const handleAddNote = (note: Note) => {
    const updatedNotes = [...notes, note];
    setNotes(updatedNotes);
    localStorage.setItem('sts_notes', JSON.stringify(updatedNotes));
  };

  const handleEditNote = (updatedNote: Note) => {
    const updatedNotes = notes.map(note => note.id === updatedNote.id ? updatedNote : note);
    setNotes(updatedNotes);
    localStorage.setItem('sts_notes', JSON.stringify(updatedNotes));
  };

  const handleDeleteNote = (id: string) => {
    if (window.confirm('Bu notu silmek istediğinizden emin misiniz?')) {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      localStorage.setItem('sts_notes', JSON.stringify(updatedNotes));
    }
  };

  const handleExportData = () => {
    try {
      const transformedServices = services.map(service => ({
        id: service.id,
        customerPhone: service.customerPhone || service.phoneNumber || '',
        address: service.address || service.description || '',
        color: service.color || 'white',
        cost: service.cost || service.feeCollected || 0,
        expenses: service.expenses || 0,
        status: service.status,
        createdAt: service.createdAt || service.date || new Date().toISOString(),
        updatedAt: service.updatedAt || new Date().toISOString()
      }));

      const data = {
        services: transformedServices,
        notes,
        missingParts,
        exportDate: new Date().toISOString()
      };
      const jsonData = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `boltyedek.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      alert('Yedekleme başarıyla tamamlandı');
    } catch (error) {
      alert('Yedekleme sırasında bir hata oluştu');
    }
  };

  const handleImportData = (file: File) => {
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          const actualData = data.data ? data.data : data;
          
          if (actualData.services) {
            localStorage.setItem('sts_services', JSON.stringify(actualData.services));
          }
          if (actualData.notes) {
            localStorage.setItem('sts_notes', JSON.stringify(actualData.notes));
          }
          if (actualData.missingParts) {
            localStorage.setItem('sts_missing_parts', JSON.stringify(actualData.missingParts));
          }
          
          loadData();
          
          const serviceCount = actualData.services ? actualData.services.length : 0;
          const noteCount = actualData.notes ? actualData.notes.length : 0;
          alert(`Veriler başarıyla yüklendi!\n${serviceCount} servis kaydı ve ${noteCount} not geri yüklendi.`);
        } catch (error) {
          alert('Dosya formatı geçersiz');
        }
      };
      reader.readAsText(file);
    } catch (error) {
      alert('Dosya yüklenirken bir hata oluştu');
    }
  };


  const handleGradientChange = (colors: { color1: string; color2: string }) => {
    setGradientColors(colors);
    try {
      localStorage.setItem('sts_gradient_colors', JSON.stringify(colors));
      console.log('Gradient colors changed to:', colors);
    } catch (error) {
      console.error('Failed to save gradient colors:', error);
    }
  };

  const handleGradientDirectionChange = (direction: string) => {
    setGradientDirection(direction);
    try {
      localStorage.setItem('sts_gradient_direction', direction);
      console.log('Gradient direction changed to:', direction);
    } catch (error) {
      console.error('Failed to save gradient direction:', error);
    }
  };

  const handleOverlayColorChange = (color: string) => {
    setOverlayColor(color);
    try {
      localStorage.setItem('sts_overlay_color', color);
    } catch (error) {
      console.error('Failed to save overlay color:', error);
    }
  };

  const handleOverlayOpacityChange = (opacity: number) => {
    setOverlayOpacity(opacity);
    try {
      localStorage.setItem('sts_overlay_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save overlay opacity:', error);
    }
  };

  const handleTextureUrlChange = (url: string) => {
    setTextureUrl(url);
    try {
      if (url) {
        localStorage.setItem('sts_texture_url', url);
      } else {
        localStorage.removeItem('sts_texture_url');
      }
    } catch (error) {
      console.error('Failed to save texture URL:', error);
    }
  };

  const handleTextureOpacityChange = (opacity: number) => {
    setTextureOpacity(opacity);
    try {
      localStorage.setItem('sts_texture_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save texture opacity:', error);
    }
  };

  const handleEnableGlowsChange = (enabled: boolean) => {
    setEnableGlows(enabled);
    try {
      localStorage.setItem('sts_enable_glows', JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save enable glows setting:', error);
    }
  };

  const handleGlowOpacityChange = (opacity: number) => {
    setGlowOpacity(opacity);
    try {
      localStorage.setItem('sts_glow_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save glow opacity:', error);
    }
  };

  const handleEnablePulsingCirclesChange = (enabled: boolean) => {
    setEnablePulsingCircles(enabled);
    try {
      localStorage.setItem('sts_enable_pulsing_circles', JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save enable pulsing circles setting:', error);
    }
  };

  const handlePulsingCircleOpacityChange = (opacity: number) => {
    setPulsingCircleOpacity(opacity);
    try {
      localStorage.setItem('sts_pulsing_circle_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save pulsing circle opacity:', error);
    }
  };

  const handleAnimationSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setAnimationSpeed(speed);
    try {
      localStorage.setItem('sts_animation_speed', speed);
    } catch (error) {
      console.error('Failed to save animation speed:', error);
    }
  };

  const handleEnableFloatingDotsChange = (enabled: boolean) => {
    setEnableFloatingDots(enabled);
    try {
      localStorage.setItem('sts_enable_floating_dots', JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save enable floating dots setting:', error);
    }
  };

  const handleFloatingDotCountChange = (count: number) => {
    setFloatingDotCount(count);
    try {
      localStorage.setItem('sts_floating_dot_count', count.toString());
    } catch (error) {
      console.error('Failed to save floating dot count:', error);
    }
  };

  const handleFloatingDotOpacityChange = (opacity: number) => {
    setFloatingDotOpacity(opacity);
    try {
      localStorage.setItem('sts_floating_dot_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save floating dot opacity:', error);
    }
  };

  const handleFloatingDotSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setFloatingDotSpeed(speed);
    try {
      localStorage.setItem('sts_floating_dot_speed', speed);
    } catch (error) {
      console.error('Failed to save floating dot speed:', error);
    }
  };

  const handleFloatingDotColorChange = (color: string) => {
    setFloatingDotColor(color);
    try {
      localStorage.setItem('sts_floating_dot_color', color);
    } catch (error) {
      console.error('Failed to save floating dot color:', error);
    }
  };

  const handlePulsingCircleCountChange = (count: number) => {
    setPulsingCircleCount(count);
    try {
      localStorage.setItem('sts_pulsing_circle_count', count.toString());
    } catch (error) {
      console.error('Failed to save pulsing circle count:', error);
    }
  };

  const handlePulsingCircleColorChange = (color: string) => {
    setPulsingCircleColor(color);
    try {
      localStorage.setItem('sts_pulsing_circle_color', color);
    } catch (error) {
      console.error('Failed to save pulsing circle color:', error);
    }
  };

  const handleEnableGradientAnimationChange = (enabled: boolean) => {
    setEnableGradientAnimation(enabled);
    try {
      localStorage.setItem('sts_enable_gradient_animation', JSON.stringify(enabled));
    } catch (error) {
      console.error('Failed to save enable gradient animation setting:', error);
    }
  };

  const handleTextureBackgroundSizeChange = (size: string) => {
    setTextureBackgroundSize(size);
    try {
      localStorage.setItem('sts_texture_background_size', size);
    } catch (error) {
      console.error('Failed to save texture background size:', error);
    }
  };

  const handleTextureBackgroundRepeatChange = (repeat: string) => {
    setTextureBackgroundRepeat(repeat);
    try {
      localStorage.setItem('sts_texture_background_repeat', repeat);
    } catch (error) {
      console.error('Failed to save texture background repeat:', error);
    }
  };

  const handleStatusBarColorChange = (color: string) => {
    setStatusBarColor(color);
    try {
      localStorage.setItem('sts_status_bar_color', color);
    } catch (error) {
      console.error('Failed to save status bar color:', error);
    }
  };

  const handleStatusBarOpacityChange = (opacity: number) => {
    setStatusBarOpacity(opacity);
    try {
      localStorage.setItem('sts_status_bar_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save status bar opacity:', error);
    }
  };

  const handleNavigationBarColorChange = (color: string) => {
    setNavigationBarColor(color);
    try {
      localStorage.setItem('sts_navigation_bar_color', color);
    } catch (error) {
      console.error('Failed to save navigation bar color:', error);
    }
  };

  const handleNavigationBarOpacityChange = (opacity: number) => {
    setNavigationBarOpacity(opacity);
    try {
      localStorage.setItem('sts_navigation_bar_opacity', opacity.toString());
    } catch (error) {
      console.error('Failed to save navigation bar opacity:', error);
    }
  };

  // Construct dynamic background style
  const getBackgroundStyle = () => {
  let backgroundStyle;
  
  // Check if it's a radial or conic gradient
  if (gradientDirection.includes('radial-gradient') || gradientDirection.includes('conic-gradient')) {
    // For radial/conic gradients, gradientDirection already contains the opening
    // e.g., "radial-gradient(circle at center" or "conic-gradient(from 0deg at center"
    backgroundStyle = `${gradientDirection}, ${gradientColors.color1} 0%, ${gradientColors.color2} 100%)`;
  } else {
    // For linear gradients, gradientDirection is just the angle/direction
    // e.g., "135deg" or "to right"
    backgroundStyle = `linear-gradient(${gradientDirection}, ${gradientColors.color1} 0%, ${gradientColors.color2} 100%)`;
  }
  
  return backgroundStyle;
};

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return (
          <ServiceListView
            services={services} 
            statusFilter={statusFilter}
            onEditService={handleEditService}
            onDeleteService={handleDeleteService}
            onViewService={handleViewService}
            onReorderServices={handleReorderServices}
            onBackToAll={handleBackToAll}
            scrollContainerRef={scrollContainerRef}
          />
        );
      case 'notes':
        return (
          <Notes
            notes={notes}
            onAddNote={handleAddNote}
            onEditNote={handleEditNote}
            onDeleteNote={handleDeleteNote}
          />
        );
      case 'reports':
        return (
          <Reports services={services} onViewService={handleViewService} />
        );
      case 'backup':
        return (
          <Backup
            onExportData={handleExportData}
            onImportData={handleImportData}
            servicesCount={services.length}
            notesCount={notes.length}
          />
        );
      case 'newService':
        return (
          <ServiceForm
            service={selectedService}
            onSave={handleSaveService}
            onCancel={() => navigateToPage('dashboard')}
            gradientColors={gradientColors}
            overlayColor={overlayColor}
          />
        );
      default:
        return (
          <ServiceListView 
            services={services} 
            statusFilter={statusFilter} 
            onEditService={handleEditService} 
            onDeleteService={handleDeleteService} 
            onViewService={handleViewService} 
            onReorderServices={handleReorderServices} 
            onBackToAll={handleBackToAll} 
            scrollContainerRef={scrollContainerRef}
          />
        );
    }
  };

  return (
    <>
      <div 
        className={`background-glow-container animation-speed-${animationSpeed}`}
        style={{
          background: getBackgroundStyle(),
          backgroundSize: enableGradientAnimation ? '400% 400%' : 'cover',
          animation: enableGradientAnimation ? 'gradientFlow var(--gradient-animation-duration) ease-in-out infinite' : 'none'
        }}
      >
        {enableGlows && (
          <>
            <div className="glow g1" style={{ opacity: glowOpacity, zIndex: 3 }}></div>
            <div className="glow g2" style={{ opacity: glowOpacity, zIndex: 3 }}></div>
            <div className="glow g3" style={{ opacity: glowOpacity, zIndex: 3 }}></div>
          </>
        )}
        {enablePulsingCircles && (
          <>
            {Array.from({ length: pulsingCircleCount }).map((_, i) => {
              const animations = ['pulseGentle', 'pulseWave', 'pulseSubtle'];
              const animationName = animations[i % 3];
              const baseDuration = 16 + (i % 8); // 16-23 seconds base
              const speedMultiplier = animationSpeed === 'slow' ? 1.5 : animationSpeed === 'fast' ? 0.7 : 1;
              const duration = baseDuration * speedMultiplier * (0.8 + Math.random() * 0.4);
              const delay = -(Math.random() * duration);
              
              // Random size between 12vw and 35vw
              const size = 12 + Math.random() * 23;
              
              // Random position
              const left = Math.random() * 80; // 0-80vw to keep circles mostly on screen
              const top = Math.random() * 80; // 0-80vh to keep circles mostly on screen
              
              // Convert hex color to rgba with opacity
              const hexToRgb = (hex: string) => {
                const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                return result ? {
                  r: parseInt(result[1], 16),
                  g: parseInt(result[2], 16),
                  b: parseInt(result[3], 16)
                } : null;
              };
              
              const rgb = hexToRgb(pulsingCircleColor);
              const borderColorWithOpacity = rgb 
                ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${pulsingCircleOpacity})`
                : `rgba(255, 255, 255, ${pulsingCircleOpacity})`;
              
              return (
                <div
                  key={i}
                  className="pulsing-circle"
                  style={{
                    width: `${size}vw`,
                    height: `${size}vw`,
                    left: `${left}vw`,
                    top: `${top}vh`,
                    animationName: animationName,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                    opacity: pulsingCircleOpacity,
                    zIndex: 3,
                    '--pulsing-circle-border-color': borderColorWithOpacity,
                  }}
                />
              );
            })}
          </>
        )}
        
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: overlayColor,
            opacity: overlayOpacity,
            zIndex: 0
          }}
        />
        
        {/* Texture Overlay */}
        {textureUrl && (
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url(${textureUrl}${textureCacheBuster ? `?v=${textureCacheBuster}` : ''})`,
              backgroundRepeat: textureBackgroundRepeat,
              backgroundSize: textureBackgroundSize,
              opacity: textureOpacity,
              zIndex: 1
            }}
          />
        )}
      </div>
      
      {/* Floating Dots - Background Layer */}
      {enableFloatingDots && (
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
          {Array.from({ length: floatingDotCount }).map((_, i) => {
            const WAIT_TIME_SECONDS = 5;
            const animations = ['floatUp', 'floatDiagonal', 'floatWave'];
            const animationName = animations[i % 3];
            const baseDuration = 12 + (i % 8); // 12-19 seconds base
            const speedMultiplier = floatingDotSpeed === 'slow' ? 1.5 : floatingDotSpeed === 'fast' ? 0.7 : 1;
            const visibleTravelDuration = baseDuration * speedMultiplier * (0.8 + Math.random() * 0.4); // Add randomness
            const totalAnimationDuration = visibleTravelDuration + WAIT_TIME_SECONDS;
            const visibleTravelPercentage = (visibleTravelDuration / totalAnimationDuration) * 100;
            const delay = -(Math.random() * totalAnimationDuration); // Random delay within one animation cycle
            
            // Calculate intermediate wave percentages for floatDiagonal and floatWave
            const wave25Percent = (visibleTravelPercentage * 0.33);
            const wave50Percent = (visibleTravelPercentage * 0.66);
            const wave75Percent = (visibleTravelPercentage * 0.75);
            
            return (
              <div
                key={i}
                className="floating-dot"
                style={{
                  left: `${Math.random() * 100}vw`,
                  animationName: animationName,
                  animationDuration: `${totalAnimationDuration}s`,
                  animationDelay: `${delay}s`,
                  backgroundColor: floatingDotColor,
                  '--floating-dot-opacity': floatingDotOpacity,
                  '--visible-travel-percentage': visibleTravelPercentage,
                  '--wave-25-percent': wave25Percent,
                  '--wave-50-percent': wave50Percent,
                  '--wave-75-percent': wave75Percent,
                }}
              />
            );
          })}
        </div>
      )}
      
      <div className="h-screen relative text-zinc-100 flex flex-col bg-transparent">
        {/* Fixed Header */}
        <Header 
          onNavigate={setPage} 
          currentPage={page}
        />
        
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-gray-700">Veriler yükleniyor...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 m-4">
            <div className="flex items-center">
              <div className="text-red-300 mr-3">⚠️</div>
              <div>
                <h3 className="text-red-100 font-medium">Hata</h3>
                <p className="text-red-200 text-sm">{error}</p>
                <button 
                  onClick={loadData}
                  className="mt-2 text-red-300 hover:text-red-100 text-sm underline"
                >
                  Yeniden yükle
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Content Area */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto hide-scrollbar" 
          style={{ paddingTop: 'var(--header-height)' }}
        >
          <div className="pt-1 px-2 pb-2 space-y-2">
            <Dashboard 
              services={services} 
              missingParts={missingParts}
              onAddMissingPart={handleAddMissingPart}
              onRemoveMissingPart={handleRemoveMissingPart}
              currentPage={page}
              statusFilter={statusFilter}
              onStatusCardClick={handleStatusCardClick}
            />
            
            <main>
              {renderPage()}
            </main>
          </div>
        </div>
        
        {viewingService && (
          <ServiceDetail
            service={viewingService}
            onClose={handleCloseServiceDetail}
            onEdit={handleEditFromDetail}
            gradientColors={gradientColors}
            overlayColor={overlayColor}
          />
        )}
        
        <SettingsPanel
          isOpen={showSettingsPanel}
          onClose={() => setShowSettingsPanel(false)}
          gradientColors={gradientColors}
          gradientDirection={gradientDirection}
          overlayColor={overlayColor}
          overlayOpacity={overlayOpacity}
          onGradientChange={handleGradientChange}
          onGradientDirectionChange={handleGradientDirectionChange}
          onOverlayColorChange={handleOverlayColorChange}
          onOverlayOpacityChange={handleOverlayOpacityChange}
          textureUrl={textureUrl}
          textureOpacity={textureOpacity}
          onTextureUrlChange={handleTextureUrlChange}
          onTextureOpacityChange={handleTextureOpacityChange}
          enableGlows={enableGlows}
          glowOpacity={glowOpacity}
          enablePulsingCircles={enablePulsingCircles}
          pulsingCircleOpacity={pulsingCircleOpacity}
          animationSpeed={animationSpeed}
          onEnableGlowsChange={handleEnableGlowsChange}
          onGlowOpacityChange={handleGlowOpacityChange}
          onEnablePulsingCirclesChange={handleEnablePulsingCirclesChange}
          onPulsingCircleOpacityChange={handlePulsingCircleOpacityChange}
          onAnimationSpeedChange={handleAnimationSpeedChange}
          enableFloatingDots={enableFloatingDots}
          floatingDotCount={floatingDotCount}
          floatingDotOpacity={floatingDotOpacity}
          floatingDotSpeed={floatingDotSpeed}
          onEnableFloatingDotsChange={handleEnableFloatingDotsChange}
          onFloatingDotCountChange={handleFloatingDotCountChange}
          onFloatingDotOpacityChange={handleFloatingDotOpacityChange}
          onFloatingDotSpeedChange={handleFloatingDotSpeedChange}
          floatingDotColor={floatingDotColor}
          onFloatingDotColorChange={handleFloatingDotColorChange}
          pulsingCircleCount={pulsingCircleCount}
          pulsingCircleColor={pulsingCircleColor}
          onPulsingCircleCountChange={handlePulsingCircleCountChange}
          onPulsingCircleColorChange={handlePulsingCircleColorChange}
          themeGradientColors={gradientColors}
          themeOverlayColor={overlayColor}
          enableGradientAnimation={enableGradientAnimation}
          onEnableGradientAnimationChange={handleEnableGradientAnimationChange}
          textureBackgroundSize={textureBackgroundSize}
          textureBackgroundRepeat={textureBackgroundRepeat}
          onTextureBackgroundSizeChange={handleTextureBackgroundSizeChange}
          onTextureBackgroundRepeatChange={handleTextureBackgroundRepeatChange}
          statusBarColor={statusBarColor}
          statusBarOpacity={statusBarOpacity}
          onStatusBarColorChange={handleStatusBarColorChange}
          onStatusBarOpacityChange={handleStatusBarOpacityChange}
          navigationBarColor={navigationBarColor}
          navigationBarOpacity={navigationBarOpacity}
          onNavigationBarColorChange={handleNavigationBarColorChange}
          onNavigationBarOpacityChange={handleNavigationBarOpacityChange}
        />
      </div>
    </>
  );
}

export default App;