import React, { useState, useEffect } from 'react';
import { Bone as XIcon, Palette as PaletteIcon, Sparkles as SparklesIcon, Shuffle, Save, Trash2 } from 'lucide-react';
import { hexToRgba } from '../utils/helpers.tsx';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  gradientColors: { color1: string; color2: string };
  gradientDirection: string;
  overlayColor: string;
  overlayOpacity: number;
  textureUrl: string;
  textureOpacity: number;
  onGradientChange: (colors: { color1: string; color2: string }) => void;
  onGradientDirectionChange: (direction: string) => void;
  onOverlayColorChange: (color: string) => void;
  onOverlayOpacityChange: (opacity: number) => void;
  onTextureUrlChange: (url: string) => void;
  onTextureOpacityChange: (opacity: number) => void;
  themeGradientColors: { color1: string; color2: string };
  enableGradientAnimation: boolean;
  onEnableGradientAnimationChange: (enabled: boolean) => void;
  enableGlows: boolean;
  glowOpacity: number;
  enablePulsingCircles: boolean;
  pulsingCircleOpacity: number;
  animationSpeed: 'slow' | 'normal' | 'fast';
  onEnableGlowsChange: (enabled: boolean) => void;
  onGlowOpacityChange: (opacity: number) => void;
  onEnablePulsingCirclesChange: (enabled: boolean) => void;
  onPulsingCircleOpacityChange: (opacity: number) => void;
  onAnimationSpeedChange: (speed: 'slow' | 'normal' | 'fast') => void;
  enableFloatingDots: boolean;
  floatingDotCount: number;
  floatingDotOpacity: number;
  floatingDotSpeed: 'slow' | 'normal' | 'fast';
  floatingDotColor: string;
  onEnableFloatingDotsChange: (enabled: boolean) => void;
  onFloatingDotCountChange: (count: number) => void;
  onFloatingDotOpacityChange: (opacity: number) => void;
  onFloatingDotSpeedChange: (speed: 'slow' | 'normal' | 'fast') => void;
  onFloatingDotColorChange: (color: string) => void;
  pulsingCircleCount: number;
  pulsingCircleColor: string;
  onPulsingCircleCountChange: (count: number) => void;
  onPulsingCircleColorChange: (color: string) => void;
  textureBackgroundSize: string;
  textureBackgroundRepeat: string;
  onTextureBackgroundSizeChange: (size: string) => void;
  onTextureBackgroundRepeatChange: (repeat: string) => void;
  statusBarColor: string;
  statusBarOpacity: number;
  onStatusBarColorChange: (color: string) => void;
  onStatusBarOpacityChange: (opacity: number) => void;
  navigationBarColor: string;
  navigationBarOpacity: number;
  onNavigationBarColorChange: (color: string) => void;
  onNavigationBarOpacityChange: (opacity: number) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  gradientColors,
  gradientDirection,
  overlayColor,
  overlayOpacity,
  textureUrl,
  textureOpacity,
  onGradientChange,
  onGradientDirectionChange,
  onOverlayColorChange,
  onOverlayOpacityChange,
  onTextureUrlChange,
  onTextureOpacityChange,
  themeGradientColors,
  enableGradientAnimation,
  onEnableGradientAnimationChange,
  enableGlows,
  glowOpacity,
  enablePulsingCircles,
  pulsingCircleOpacity,
  animationSpeed,
  onEnableGlowsChange,
  onGlowOpacityChange,
  onEnablePulsingCirclesChange,
  onPulsingCircleOpacityChange,
  onAnimationSpeedChange,
  enableFloatingDots,
  floatingDotCount,
  floatingDotOpacity,
  floatingDotSpeed,
  floatingDotColor,
  onEnableFloatingDotsChange,
  onFloatingDotCountChange,
  onFloatingDotOpacityChange,
  onFloatingDotSpeedChange,
  onFloatingDotColorChange,
  pulsingCircleCount,
  pulsingCircleColor,
  onPulsingCircleCountChange,
  onPulsingCircleColorChange,
  textureBackgroundSize,
  textureBackgroundRepeat,
  onTextureBackgroundSizeChange,
  onTextureBackgroundRepeatChange,
  statusBarColor,
  statusBarOpacity,
  onStatusBarColorChange,
  onStatusBarOpacityChange,
  navigationBarColor,
  navigationBarOpacity,
  onNavigationBarColorChange,
  onNavigationBarOpacityChange,
}) => {
  const [color1, setColor1] = useState(gradientColors.color1);
  const [color2, setColor2] = useState(gradientColors.color2);
  const [color3, setColor3] = useState('#000000');
  const [useThreeColors, setUseThreeColors] = useState(false);
  const [color1Stop, setColor1Stop] = useState(0);
  const [color2Stop, setColor2Stop] = useState(50);
  const [color3Stop, setColor3Stop] = useState(100);
  const [localGradientDirection, setLocalGradientDirection] = useState(gradientDirection);
  const [localOverlayColor, setLocalOverlayColor] = useState(overlayColor);
  const [localOverlayOpacity, setLocalOverlayOpacity] = useState(overlayOpacity);
  const [localTextureUrl, setLocalTextureUrl] = useState(textureUrl);
  const [localTextureOpacity, setLocalTextureOpacity] = useState(textureOpacity);
  const [localTextureBackgroundSize, setLocalTextureBackgroundSize] = useState(textureBackgroundSize);
  const [localTextureBackgroundRepeat, setLocalTextureBackgroundRepeat] = useState(textureBackgroundRepeat);
  const [activeTab, setActiveTab] = useState<'gradient' | 'texture' | 'animations'>('gradient');
  const [savedPalettes, setSavedPalettes] = useState<Array<{ name: string; colors: { color1: string; color2: string; color3?: string } }>>([]);
  const [gradientType, setGradientType] = useState<'linear' | 'radial' | 'conic'>('linear');

  const [localEnableGlows, setLocalEnableGlows] = useState(enableGlows);
  const [localGlowOpacity, setLocalGlowOpacity] = useState(glowOpacity);
  const [localEnablePulsingCircles, setLocalEnablePulsingCircles] = useState(enablePulsingCircles);
  const [localPulsingCircleOpacity, setLocalPulsingCircleOpacity] = useState(pulsingCircleOpacity);
  const [localAnimationSpeed, setLocalAnimationSpeed] = useState(animationSpeed);
  const [localEnableFloatingDots, setLocalEnableFloatingDots] = useState(enableFloatingDots);
  const [localFloatingDotCount, setLocalFloatingDotCount] = useState(floatingDotCount);
  const [localFloatingDotOpacity, setLocalFloatingDotOpacity] = useState(floatingDotOpacity);
  const [localFloatingDotSpeed, setLocalFloatingDotSpeed] = useState(floatingDotSpeed);
  const [localFloatingDotColor, setLocalFloatingDotColor] = useState(floatingDotColor);
  const [localPulsingCircleCount, setLocalPulsingCircleCount] = useState(pulsingCircleCount);
  const [localPulsingCircleColor, setLocalPulsingCircleColor] = useState(pulsingCircleColor);
  const [localEnableGradientAnimation, setLocalEnableGradientAnimation] = useState(enableGradientAnimation);
  const [localStatusBarColor, setLocalStatusBarColor] = useState(statusBarColor);
  const [localStatusBarOpacity, setLocalStatusBarOpacity] = useState(statusBarOpacity);
  const [localNavigationBarColor, setLocalNavigationBarColor] = useState(navigationBarColor);
  const [localNavigationBarOpacity, setLocalNavigationBarOpacity] = useState(navigationBarOpacity);

  // Load saved palettes from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sts_saved_palettes');
      if (saved) {
        setSavedPalettes(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load saved palettes:', error);
    }
  }, []);

  useEffect(() => {
    setColor1(gradientColors.color1);
    setColor2(gradientColors.color2);
    setLocalGradientDirection(gradientDirection);
    setLocalOverlayColor(overlayColor);
    setLocalOverlayOpacity(overlayOpacity);
    setLocalTextureUrl(textureUrl);
    setLocalTextureOpacity(textureOpacity);
    setLocalTextureBackgroundSize(textureBackgroundSize);
    setLocalTextureBackgroundRepeat(textureBackgroundRepeat);
    setLocalEnableGlows(enableGlows);
    setLocalGlowOpacity(glowOpacity);
    setLocalEnablePulsingCircles(enablePulsingCircles);
    setLocalPulsingCircleOpacity(pulsingCircleOpacity);
    setLocalAnimationSpeed(animationSpeed);
    setLocalEnableFloatingDots(enableFloatingDots);
    setLocalFloatingDotCount(floatingDotCount);
    setLocalFloatingDotOpacity(floatingDotOpacity);
    setLocalFloatingDotSpeed(floatingDotSpeed);
    setLocalFloatingDotColor(floatingDotColor);
    setLocalPulsingCircleCount(pulsingCircleCount);
    setLocalPulsingCircleColor(pulsingCircleColor);
    setLocalEnableGradientAnimation(enableGradientAnimation);
    setLocalStatusBarColor(statusBarColor);
    setLocalStatusBarOpacity(statusBarOpacity);
    setLocalNavigationBarColor(navigationBarColor);
    setLocalNavigationBarOpacity(navigationBarOpacity);
  }, [
    gradientColors,
    gradientDirection,
    overlayColor,
    overlayOpacity,
    textureUrl,
    textureOpacity,
    enableGlows,
    glowOpacity,
    enablePulsingCircles,
    pulsingCircleOpacity,
    animationSpeed,
    enableFloatingDots,
    floatingDotCount,
    floatingDotOpacity,
    floatingDotSpeed,
    floatingDotColor,
    pulsingCircleCount,
    pulsingCircleColor,
    enableGradientAnimation,
    textureBackgroundSize,
    textureBackgroundRepeat,
    statusBarColor,
    statusBarOpacity,
    navigationBarColor,
    navigationBarOpacity,
  ]);

  const generateRandomGradient = () => {
    const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    const newColor1 = randomColor();
    const newColor2 = randomColor();
    handleGradientChange(newColor1, newColor2);
  };

  const savePalette = () => {
    const name = prompt('Palet adı girin:');
    if (name) {
      const newPalette = {
        name,
        colors: useThreeColors ? { color1, color2, color3 } : { color1, color2 },
      };
      const updated = [...savedPalettes, newPalette];
      setSavedPalettes(updated);
      try {
        localStorage.setItem('sts_saved_palettes', JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save palette:', error);
      }
    }
  };

  const deletePalette = (index: number) => {
    const updated = savedPalettes.filter((_, i) => i !== index);
    setSavedPalettes(updated);
    try {
      localStorage.setItem('sts_saved_palettes', JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to delete palette:', error);
    }
  };

  const loadPalette = (palette: { name: string; colors: { color1: string; color2: string; color3?: string } }) => {
    if (palette.colors.color3) {
      setColor3(palette.colors.color3);
      setUseThreeColors(true);
    }
    handleGradientChange(palette.colors.color1, palette.colors.color2);
  };

  const buildGradientString = () => {
    let gradient = '';
    if (gradientType === 'linear') {
      gradient = `linear-gradient(${localGradientDirection}, `;
    } else if (gradientType === 'radial') {
      gradient = `radial-gradient(circle at center, `;
    } else if (gradientType === 'conic') {
      gradient = `conic-gradient(from 0deg at 50% 50%, `;
    }

    if (useThreeColors) {
      gradient += `${color1} ${color1Stop}%, ${color2} ${color2Stop}%, ${color3} ${color3Stop}%)`;
    } else {
      gradient += `${color1} ${color1Stop}%, ${color2} ${color2Stop}%)`;
    }

    return gradient;
  };

  const getGradientAnimationStyle = () => {
    if (!enableGradientAnimation) return {};

    const duration = animationSpeed === 'slow' ? '10s' : animationSpeed === 'normal' ? '5s' : '2s';
    let animationName = '';

    if (gradientType === 'linear') {
      animationName = 'linearGradientShift';
    } else if (gradientType === 'radial') {
      animationName = 'radialGradientPulse';
    } else if (gradientType === 'conic') {
      animationName = 'conicGradientRotate';
    }

    return {
      animation: `${animationName} ${duration} linear infinite`,
    };
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setLocalTextureUrl(imageUrl);
      onTextureUrlChange(imageUrl);
      setActiveTab('texture');
    }
  };

  const handleTextureOpacityChange = (opacity: number) => {
    setLocalTextureOpacity(opacity);
    onTextureOpacityChange(opacity);
  };

  const handleTextureBackgroundSizeChange = (size: string) => {
    setLocalTextureBackgroundSize(size);
    onTextureBackgroundSizeChange(size);
  };

  const handleTextureBackgroundRepeatChange = (repeat: string) => {
    setLocalTextureBackgroundRepeat(repeat);
    onTextureBackgroundRepeatChange(repeat);
  };

  const clearTexture = () => {
    setLocalTextureUrl('');
    onTextureUrlChange('');
    setLocalTextureOpacity(1);
    onTextureOpacityChange(1);
    setLocalTextureBackgroundSize('cover');
    onTextureBackgroundSizeChange('cover');
    setLocalTextureBackgroundRepeat('no-repeat');
    onTextureBackgroundRepeatChange('no-repeat');
  };

  const handleGradientChange = (newColor1: string, newColor2: string) => {
    setColor1(newColor1);
    setColor2(newColor2);
    onGradientChange({ color1: newColor1, color2: newColor2 });
    setActiveTab('gradient');
  };

  const handleGradientDirectionChange = (direction: string) => {
    setLocalGradientDirection(direction);
    onGradientDirectionChange(direction);
  };

  const handleOverlayColorChange = (color: string) => {
    setLocalOverlayColor(color);
    onOverlayColorChange(color);
  };

  const handleOverlayOpacityChange = (opacity: number) => {
    setLocalOverlayOpacity(opacity);
    onOverlayOpacityChange(opacity);
  };

  const handleEnableGlowsChange = (enabled: boolean) => {
    setLocalEnableGlows(enabled);
    onEnableGlowsChange(enabled);
  };

  const handleGlowOpacityChange = (opacity: number) => {
    setLocalGlowOpacity(opacity);
    onGlowOpacityChange(opacity);
  };

  const handleEnablePulsingCirclesChange = (enabled: boolean) => {
    setLocalEnablePulsingCircles(enabled);
    onEnablePulsingCirclesChange(enabled);
  };

  const handlePulsingCircleOpacityChange = (opacity: number) => {
    setLocalPulsingCircleOpacity(opacity);
    onPulsingCircleOpacityChange(opacity);
  };

  const handleAnimationSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setLocalAnimationSpeed(speed);
    onAnimationSpeedChange(speed);
  };

  const handleEnableFloatingDotsChange = (enabled: boolean) => {
    setLocalEnableFloatingDots(enabled);
    onEnableFloatingDotsChange(enabled);
  };

  const handleFloatingDotCountChange = (count: number) => {
    setLocalFloatingDotCount(count);
    onFloatingDotCountChange(count);
  };

  const handleFloatingDotOpacityChange = (opacity: number) => {
    setLocalFloatingDotOpacity(opacity);
    onFloatingDotOpacityChange(opacity);
  };

  const handleFloatingDotSpeedChange = (speed: 'slow' | 'normal' | 'fast') => {
    setLocalFloatingDotSpeed(speed);
    onFloatingDotSpeedChange(speed);
  };

  const handleFloatingDotColorChange = (color: string) => {
    setLocalFloatingDotColor(color);
    onFloatingDotColorChange(color);
  };

  const handlePulsingCircleCountChange = (count: number) => {
    setLocalPulsingCircleCount(count);
    onPulsingCircleCountChange(count);
  };

  const handlePulsingCircleColorChange = (color: string) => {
    setLocalPulsingCircleColor(color);
    onPulsingCircleColorChange(color);
  };

  const handleEnableGradientAnimationChange = (enabled: boolean) => {
    setLocalEnableGradientAnimation(enabled);
    onEnableGradientAnimationChange(enabled);
  };

  const handleStatusBarColorChange = (color: string) => {
    setLocalStatusBarColor(color);
    onStatusBarColorChange(color);
  };

  const handleStatusBarOpacityChange = (opacity: number) => {
    setLocalStatusBarOpacity(opacity);
    onStatusBarOpacityChange(opacity);
  };

  const handleNavigationBarColorChange = (color: string) => {
    setLocalNavigationBarColor(color);
    onNavigationBarColorChange(color);
  };

  const handleNavigationBarOpacityChange = (opacity: number) => {
    setLocalNavigationBarOpacity(opacity);
    onNavigationBarOpacityChange(opacity);
  };

  const matchStatusBarWithTheme = () => {
    handleStatusBarColorChange(color1);
    handleStatusBarOpacityChange(1.0);
  };

  const matchNavigationBarWithTheme = () => {
    handleNavigationBarColorChange(color1);
    handleNavigationBarOpacityChange(1.0);
  };

  const resetStatusBarColor = () => {
    handleStatusBarColorChange('#2f3d4b');
    handleStatusBarOpacityChange(1.0);
  };

  const resetNavigationBarColor = () => {
    handleNavigationBarColorChange('#2f3d4b');
    handleNavigationBarOpacityChange(1.0);
  };

  // Enhanced corporate gradient presets
  const presetGradients = [
    { name: 'Varsayılan', color1: '#2f3d4b', color2: '#1a202c' },
    { name: 'Gece Mavisi', color1: '#0f172a', color2: '#1e293b' },
    { name: 'Derin Okyanus', color1: '#0c4a6e', color2: '#164e63' },
    { name: 'Koyu Orman', color1: '#14532d', color2: '#166534' },
    { name: 'Antrasit', color1: '#111827', color2: '#4b5563' },
    { name: 'Slate Gri', color1: '#0f172a', color2: '#475569' },
    { name: 'Teal Derinlik', color1: '#042f2e', color2: '#0f766e' },
    { name: 'İndigo Gece', color1: '#312e81', color2: '#6366f1' },
    { name: 'Emerald Koyu', color1: '#022c22', color2: '#059669' },
    { name: 'Çelik Mavi', color1: '#1e3a8a', color2: '#3730a3' },
    { name: 'Kömür Karası', color1: '#18181b', color2: '#27272a' },
    { name: 'Bordo Derinlik', color1: '#450a0a', color2: '#7f1d1d' },
    { name: 'Lacivert Gölge', color1: '#1e1b4b', color2: '#3730a3' },
    { name: 'Koyu Yeşil', color1: '#052e16', color2: '#15803d' },
    { name: 'Gri Bulut', color1: '#374151', color2: '#6b7280' },
    { name: 'Kahve Tonları', color1: '#451a03', color2: '#92400e' },
    { name: 'Midnight Blue', color1: '#0c1445', color2: '#1e3a8a' },
    { name: 'Forest Shadow', color1: '#0a2e0a', color2: '#166534' },
    { name: 'Steel Gray', color1: '#1f2937', color2: '#6b7280' },
    { name: 'Deep Purple', color1: '#2d1b69', color2: '#5b21b6' },
    { name: 'Ocean Depth', color1: '#0e4b99', color2: '#1e40af' },
    { name: 'Charcoal', color1: '#1c1c1c', color2: '#404040' },
    { name: 'Navy Storm', color1: '#1a237e', color2: '#3f51b5' },
    { name: 'Dark Teal', color1: '#004d40', color2: '#00695c' },
    { name: 'Graphite', color1: '#263238', color2: '#546e7a' },
    { name: 'Royal Navy', color1: '#1a1a2e', color2: '#16213e' },
    { name: 'Corporate Blue', color1: '#1565c0', color2: '#0d47a1' },
    { name: 'Executive Gray', color1: '#37474f', color2: '#607d8b' },
    { name: 'Sunset Amber', color1: '#78350f', color2: '#ea580c' },
    { name: 'Volcanic Red', color1: '#7f1d1d', color2: '#dc2626' },
    { name: 'Arctic Frost', color1: '#0c4a6e', color2: '#06b6d4' },
    { name: 'Mystic Purple', color1: '#581c87', color2: '#a855f7' },
  ];

  const gradientDirections = [
    { value: '135deg', label: 'Çapraz (↘)' },
    { value: '45deg', label: 'Çapraz (↗)' },
    { value: '90deg', label: 'Soldan Sağa (→)' },
    { value: '180deg', label: 'Yukarıdan Aşağı (↓)' },
    { value: '270deg', label: 'Sağdan Sola (←)' },
    { value: '0deg', label: 'Aşağıdan Yukarı (↑)' },
    { value: 'to top right', label: 'Sağ Üst Köşe' },
    { value: 'to bottom right', label: 'Sağ Alt Köşe' },
    { value: 'to bottom left', label: 'Sol Alt Köşe' },
    { value: 'to top left', label: 'Sol Üst Köşe' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed top-[var(--header-height)] left-0 right-0 bottom-0 backdrop-blur-sm z-[1002] p-3 flex items-center justify-center">
      <style>
        {`
          @keyframes linearGradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes radialGradientPulse {
            0% { background-size: 100% 100%; }
            50% { background-size: 150% 150%; }
            100% { background-size: 100% 100%; }
          }
          @keyframes conicGradientRotate {
            0% { background: conic-gradient(from 0deg at 50% 50%, ${color1} 0%, ${color2} 50%, ${color1} 100%); }
            100% { background: conic-gradient(from 360deg at 50% 50%, ${color1} 0%, ${color2} 50%, ${color1} 100%); }
          }
        `}
      </style>
      <div
        className="backdrop-blur-xl rounded-xl shadow-2xl border border-zinc-700/50 w-full max-w-md max-h-[calc(100vh-var(--header-height)-24px)] flex flex-col overflow-hidden transform transition-all duration-300 ease-out"
        style={{ backgroundColor: hexToRgba(themeGradientColors.color1, 0.95) }}
      >
        {/* Header */}
        <div
          className="backdrop-blur-md px-4 py-3 flex items-center justify-between flex-shrink-0 border-b border-zinc-700/50"
          style={{ backgroundColor: hexToRgba(themeGradientColors.color1, 0.6) }}
        >
          <div className="flex items-center space-x-2">
            <SparklesIcon className="h-5 w-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Tema Ayarları</h2>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:bg-white/10 p-2 rounded-lg transition-all duration-200 min-w-[40px] min-h-[40px] flex items-center justify-center hover:text-white"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {/* Tab Selection */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setActiveTab('gradient')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg transition-all duration-200 transform ${
                activeTab === 'gradient'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 scale-105 shadow-lg'
                  : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:bg-zinc-800/70 hover:scale-102'
              }`}
            >
              <PaletteIcon className="h-4 w-4" />
              <span className="text-sm font-medium">Degrade</span>
            </button>
            <button
              onClick={() => setActiveTab('texture')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg transition-all duration-200 transform ${
                activeTab === 'texture'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 scale-105 shadow-lg'
                  : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:bg-zinc-800/70 hover:scale-102'
              }`}
            >
              <SparklesIcon className="h-4 w-4" />
              <span className="text-sm font-medium">Doku</span>
            </button>
            <button
              onClick={() => setActiveTab('animations')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg transition-all duration-200 transform ${
                activeTab === 'animations'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 scale-105 shadow-lg'
                  : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:bg-zinc-800/70 hover:scale-102'
              }`}
            >
              <SparklesIcon className="h-4 w-4" />
              <span className="text-sm font-medium">Animasyonlar</span>
            </button>
          </div>

          {/* Background Overlay Settings */}
          <div className="space-y-3 bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Arka Plan Karartma/Soldurma
              </label>
              <div className="space-y-2.5">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Overlay Rengi</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={localOverlayColor}
                      onChange={(e) => handleOverlayColorChange(e.target.value)}
                      className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer transition-transform hover:scale-105"
                    />
                    <input
                      type="text"
                      value={localOverlayColor}
                      onChange={(e) => handleOverlayColorChange(e.target.value)}
                      className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 hover:bg-zinc-800/70"
                      placeholder="#000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">
                    Yoğunluk: {Math.round(localOverlayOpacity * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={localOverlayOpacity}
                    onChange={(e) => handleOverlayOpacityChange(parseFloat(e.target.value))}
                    className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider transition-all duration-200"
                  />
                  <div className="flex justify-between text-xs text-zinc-500 mt-1">
                    <span>Şeffaf</span>
                    <span>Opak</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gradient Section */}
          {activeTab === 'gradient' && (
            <div className="space-y-3 animate-in slide-in-from-right-2 duration-300">
              {/* Gradient Type Selection */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Degrade Tipi
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setGradientType('linear')}
                    className={`py-2 px-3 rounded-lg text-xs transition-all ${
                      gradientType === 'linear'
                        ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                        : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50'
                    }`}
                  >
                    Lineer
                  </button>
                  <button
                    onClick={() => setGradientType('radial')}
                    className={`py-2 px-3 rounded-lg text-xs transition-all ${
                      gradientType === 'radial'
                        ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                        : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50'
                    }`}
                  >
                    Radyal
                  </button>
                  <button
                    onClick={() => setGradientType('conic')}
                    className={`py-2 px-3 rounded-lg text-xs transition-all ${
                      gradientType === 'conic'
                        ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                        : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50'
                    }`}
                  >
                    Konik
                  </button>
                </div>
              </div>

              {/* Color Controls */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-zinc-300">
                    Renk Kontrolleri
                  </label>
                  <button
                    onClick={() => setUseThreeColors(!useThreeColors)}
                    className="text-xs text-blue-400 hover:text-blue-300 underline"
                  >
                    {useThreeColors ? '2 Renk' : '3 Renk'}
                  </button>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Renk 1 ({color1Stop}%)</label>
                    <div className="flex items-center space-x-2 mb-2">
                      <input
                        type="color"
                        value={color1}
                        onChange={(e) => handleGradientChange(e.target.value, color2)}
                        className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer transition-transform hover:scale-105"
                      />
                      <input
                        type="text"
                        value={color1}
                        onChange={(e) => handleGradientChange(e.target.value, color2)}
                        className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={color1Stop}
                      onChange={(e) => setColor1Stop(parseInt(e.target.value))}
                      className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Renk 2 ({color2Stop}%)</label>
                    <div className="flex items-center space-x-2 mb-2">
                      <input
                        type="color"
                        value={color2}
                        onChange={(e) => handleGradientChange(color1, e.target.value)}
                        className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer transition-transform hover:scale-105"
                      />
                      <input
                        type="text"
                        value={color2}
                        onChange={(e) => handleGradientChange(color1, e.target.value)}
                        className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50"
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={color2Stop}
                      onChange={(e) => setColor2Stop(parseInt(e.target.value))}
                      className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  {useThreeColors && (
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Renk 3 ({color3Stop}%)</label>
                      <div className="flex items-center space-x-2 mb-2">
                        <input
                          type="color"
                          value={color3}
                          onChange={(e) => setColor3(e.target.value)}
                          className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer transition-transform hover:scale-105"
                        />
                        <input
                          type="text"
                          value={color3}
                          onChange={(e) => setColor3(e.target.value)}
                          className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50"
                        />
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={color3Stop}
                        onChange={(e) => setColor3Stop(parseInt(e.target.value))}
                        className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Gradient Direction (only for linear) */}
              {gradientType === 'linear' && (
                <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Degrade Yönü
                  </label>
                  <select
                    value={localGradientDirection}
                    onChange={(e) => handleGradientDirectionChange(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50 text-sm transition-all duration-200 hover:bg-zinc-800/70"
                  >
                    {gradientDirections.map((direction) => (
                      <option key={direction.value} value={direction.value}>
                        {direction.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Gradient Animation Toggle */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-zinc-300">Gradyan Animasyonu</label>
                  <button
                    onClick={() => handleEnableGradientAnimationChange(!enableGradientAnimation)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      enableGradientAnimation ? 'bg-blue-600' : 'bg-zinc-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        enableGradientAnimation ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Hızlı İşlemler
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={generateRandomGradient}
                    className="flex items-center justify-center space-x-2 py-2 px-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 rounded-lg border border-purple-500/30 transition-all text-xs"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Rastgele</span>
                  </button>
                  <button
                    onClick={savePalette}
                    className="flex items-center justify-center space-x-2 py-2 px-3 bg-green-600/20 hover:bg-green-600/30 text-green-300 rounded-lg border border-green-500/30 transition-all text-xs"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Kaydet</span>
                  </button>
                </div>
              </div>

              {/* Saved Palettes */}
              {savedPalettes.length > 0 && (
                <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Kayıtlı Paletlerim
                  </label>
                  <div className="space-y-1.5">
                    {savedPalettes.map((palette, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800/70 border border-zinc-700/50"
                      >
                        <button
                          onClick={() => loadPalette(palette)}
                          className="flex items-center space-x-2 flex-1"
                        >
                          <div
                            className="w-6 h-6 rounded-full border border-zinc-600"
                            style={{
                              background: `linear-gradient(135deg, ${palette.colors.color1}, ${palette.colors.color2})`,
                            }}
                          />
                          <span className="text-xs text-zinc-300">{palette.name}</span>
                        </button>
                        <button
                          onClick={() => deletePalette(index)}
                          className="p-1 text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preset Gradients */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Hazır Kurumsal Temalar
                </label>
                <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
                  {presetGradients.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => handleGradientChange(preset.color1, preset.color2)}
                      className="flex items-center space-x-2 p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800/70 border border-zinc-700/50 transition-all duration-200 hover:scale-102 hover:shadow-md"
                    >
                      <div
                        className="w-6 h-6 rounded-full border border-zinc-600 shadow-inner"
                        style={{
                          background: `linear-gradient(135deg, ${preset.color1}, ${preset.color2})`,
                        }}
                      />
                      <span className="text-xs text-zinc-300 truncate">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Canlı Önizleme
                </label>
                <div
                  className="w-full h-32 rounded-lg border border-zinc-600 relative overflow-hidden shadow-inner transition-all duration-300"
                  style={{
                    background: buildGradientString(),
                    ...getGradientAnimationStyle(),
                    backgroundSize: gradientType === 'radial' ? '150% 150%' : gradientType === 'linear' ? '200% 200%' : '100% 100%',
                  }}
                >
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      backgroundColor: localOverlayColor,
                      opacity: localOverlayOpacity,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg font-bold drop-shadow-lg">
                      STS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Texture Section */}
          {activeTab === 'texture' && (
            <div className="space-y-3 animate-in slide-in-from-right-2 duration-300">
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Arka Plan Resmi
                </label>
                <div className="space-y-2.5">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Resim Yükle</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 text-sm"
                    />
                  </div>
                  {localTextureUrl && (
                    <>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">
                          Şeffaflık: {Math.round(localTextureOpacity * 100)}%
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={localTextureOpacity}
                          onChange={(e) => handleTextureOpacityChange(parseFloat(e.target.value))}
                          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-zinc-500 mt-1">
                          <span>Şeffaf</span>
                          <span>Opak</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Arka Plan Boyutu</label>
                        <select
                          value={localTextureBackgroundSize}
                          onChange={(e) => handleTextureBackgroundSizeChange(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50 text-sm"
                        >
                          <option value="cover">Kapla</option>
                          <option value="contain">İçine Sığdır</option>
                          <option value="auto">Otomatik</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Arka Plan Tekrarı</label>
                        <select
                          value={localTextureBackgroundRepeat}
                          onChange={(e) => handleTextureBackgroundRepeatChange(e.target.value)}
                          className="w-full px-3 py-2 bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100 focus:ring-1 focus:ring-blue-500/50 text-sm"
                        >
                          <option value="no-repeat">Tekrar Yok</option>
                          <option value="repeat">Tekrar Et</option>
                          <option value="repeat-x">Yatay Tekrar</option>
                          <option value="repeat-y">Dikey Tekrar</option>
                        </select>
                      </div>
                      <button
                        onClick={clearTexture}
                        className="flex items-center justify-center space-x-2 py-2 px-3 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded-lg border border-red-500/30 transition-all text-xs"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Resmi Kaldır</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
              {/* Texture Live Preview */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Canlı Önizleme
                </label>
                <div
                  className="w-full h-32 rounded-lg border border-zinc-600 relative overflow-hidden shadow-inner transition-all duration-300"
                  style={{
                    backgroundImage: localTextureUrl ? `url(${localTextureUrl})` : 'none',
                    backgroundSize: localTextureBackgroundSize,
                    backgroundRepeat: localTextureBackgroundRepeat,
                    opacity: localTextureOpacity,
                  }}
                >
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      backgroundColor: localOverlayColor,
                      opacity: localOverlayOpacity,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg font-bold drop-shadow-lg">
                      STS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Animations Section */}
          {activeTab === 'animations' && (
            <div className="space-y-3 animate-in slide-in-from-left-2 duration-300">
              {/* Floating Dots */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-zinc-300">Yüzen Noktalar</label>
                  <button
                    onClick={() => handleEnableFloatingDotsChange(!enableFloatingDots)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      enableFloatingDots ? 'bg-blue-600' : 'bg-zinc-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        enableFloatingDots ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {enableFloatingDots && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">
                        Nokta Sayısı: {floatingDotCount}
                      </label>
                      <input
                        type="range"
                        min="3"
                        max="30"
                        value={floatingDotCount}
                        onChange={(e) => handleFloatingDotCountChange(parseInt(e.target.value))}
                        className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">
                        Soldurma: {Math.round(floatingDotOpacity * 100)}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={floatingDotOpacity}
                        onChange={(e) => handleFloatingDotOpacityChange(parseFloat(e.target.value))}
                        className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Hız</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['slow', 'normal', 'fast'] as const).map((speed) => (
                          <button
                            key={speed}
                            onClick={() => handleFloatingDotSpeedChange(speed)}
                            className={`py-2 px-3 rounded-lg text-xs transition-all ${
                              floatingDotSpeed === speed
                                ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                                : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50'
                            }`}
                          >
                            {speed === 'slow' ? 'Yavaş' : speed === 'normal' ? 'Normal' : 'Hızlı'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Renk</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={floatingDotColor}
                          onChange={(e) => handleFloatingDotColorChange(e.target.value)}
                          className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer"
                        />
                        <input
                          type="text"
                          value={floatingDotColor}
                          onChange={(e) => handleFloatingDotColorChange(e.target.value)}
                          className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Pulsing Circles */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-zinc-300">Nabız Efektleri</label>
                  <button
                    onClick={() => handleEnablePulsingCirclesChange(!enablePulsingCircles)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      enablePulsingCircles ? 'bg-blue-600' : 'bg-zinc-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        enablePulsingCircles ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {enablePulsingCircles && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">
                        Daire Sayısı: {pulsingCircleCount}
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="15"
                        value={pulsingCircleCount}
                        onChange={(e) => handlePulsingCircleCountChange(parseInt(e.target.value))}
                        className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">
                        Soldurma: {Math.round(pulsingCircleOpacity * 100)}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={pulsingCircleOpacity}
                        onChange={(e) => handlePulsingCircleOpacityChange(parseFloat(e.target.value))}
                        className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Renk</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={pulsingCircleColor}
                          onChange={(e) => handlePulsingCircleColorChange(e.target.value)}
                          className="w-10 h-10 rounded-lg border border-zinc-600 bg-transparent cursor-pointer"
                        />
                        <input
                          type="text"
                          value={pulsingCircleColor}
                          onChange={(e) => handlePulsingCircleColorChange(e.target.value)}
                          className="flex-1 px-2 py-2 text-xs bg-zinc-800/50 border border-zinc-600 rounded-lg text-zinc-100"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Glows */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-zinc-300">Işıltı Efektleri</label>
                  <button
                    onClick={() => handleEnableGlowsChange(!enableGlows)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      enableGlows ? 'bg-blue-600' : 'bg-zinc-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        enableGlows ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {enableGlows && (
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      Soldurma: {Math.round(glowOpacity * 100)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={glowOpacity}
                      onChange={(e) => handleGlowOpacityChange(parseFloat(e.target.value))}
                      className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                )}
              </div>

              {/* Global Animation Speed */}
              <div className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-700/30">
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Genel Animasyon Hızı
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['slow', 'normal', 'fast'] as const).map((speed) => (
                    <button
                      key={speed}
                      onClick={() => handleAnimationSpeedChange(speed)}
                      className={`py-2 px-3 rounded-lg text-xs transition-all ${
                        animationSpeed === speed
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                          : 'bg-zinc-800/50 text-zinc-400 border border-zinc-700/50'
                      }`}
                    >
                      {speed === 'slow' ? 'Yavaş' : speed === 'normal' ? 'Normal' : 'Hızlı'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;