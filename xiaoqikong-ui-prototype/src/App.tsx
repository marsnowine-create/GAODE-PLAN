import React, { useState } from 'react';
import { 
  ChevronLeft, Mic, X, ChevronRight, Layers, SquarePen, 
  LocateFixed, Search, Star, Share, Hotel, Signal, Wifi,
  Ticket, Map, Phone, Megaphone, MoreHorizontal,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Shared Components ---

const DynamicIsland = () => (
  <div className="w-[125px] h-[37px] bg-black rounded-[20px] absolute top-3 left-1/2 -translate-x-1/2 z-[100]" />
);

const StatusBar = ({ light = false }: { light?: boolean }) => (
  <div className={`absolute top-0 w-full px-8 pt-4 flex justify-between items-end text-sm font-semibold z-50 ${light ? 'text-white' : 'text-slate-900'}`}>
    <span>14:45</span>
    <div className="flex gap-1.5 items-center">
      <Signal size={14} />
      <Wifi size={14} />
      <div className={`w-6 h-3 border border-current rounded-sm relative opacity-80`}>
        <div className="absolute inset-0.5 bg-current w-2.5 rounded-xs" />
      </div>
    </div>
  </div>
);

// --- Screen 1: Map Mode ---

const MapScreen = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="h-full w-full relative overflow-hidden bg-slate-100">
      <DynamicIsland />
      <StatusBar />

      {/* Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1000')",
        }}
      >
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Map Path Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 440 956">
        <path 
          d="M120 350 Q 150 280, 200 320 T 300 350 T 380 300" 
          fill="none" 
          stroke="#3B82F6" 
          strokeWidth="4" 
          className="map-path" 
          opacity="0.8"
        />
      </svg>

      {/* Floating Header */}
      <div className="absolute top-14 left-4 right-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer">
          <ChevronLeft size={20} />
        </div>
        <div className="flex-1 h-10 bg-white rounded-full shadow-lg flex items-center px-4 justify-between" onClick={onNext}>
          <span className="font-bold text-slate-800 text-sm">小七孔景区</span>
          <div className="flex gap-4 text-blue-500">
            <Mic size={18} />
            <X size={18} className="text-slate-200" />
          </div>
        </div>
      </div>

      {/* Map Marker */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative group cursor-pointer" onClick={onNext}>
          <div className="bg-white px-3 py-1.5 rounded-xl shadow-2xl border border-blue-50 flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-500 rounded-lg text-white flex items-center justify-center">
              <Ticket size={14} />
            </div>
            <div>
              <p className="text-xs font-bold leading-tight text-slate-900">立即购票</p>
              <p className="text-[10px] text-slate-500">入园方便免排队</p>
            </div>
            <ChevronRight size={14} className="text-slate-300" />
          </div>
          <div className="w-3 h-3 bg-white rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2 shadow-lg border-r border-b border-blue-50" />
        </div>
      </motion.div>

      {/* Floating Buttons */}
      <div className="absolute right-4 bottom-80 flex flex-col gap-3">
        <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors">
          <Layers size={20} />
        </div>
        <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors">
          <SquarePen size={20} />
        </div>
        <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-blue-500 hover:bg-slate-50 transition-colors">
          <LocateFixed size={20} />
        </div>
      </div>

      {/* Bottom Sheet */}
      <motion.div 
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        className="absolute bottom-0 w-full bg-white rounded-t-[32px] shadow-[0_-15px_50px_rgba(0,0,0,0.15)] px-4 pt-2 pb-24 z-20"
      >
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-5" />
        
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
          <div className="flex-shrink-0 bg-rose-50 text-rose-600 text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-rose-100 font-medium">
            <span className="bg-rose-500 text-white px-1 py-0.5 rounded text-[9px] uppercase tracking-wider">限时</span> 01:40:32 满200减4
          </div>
          <div className="flex-shrink-0 bg-rose-50 text-rose-600 text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-rose-100 font-medium">
            <span className="bg-rose-500 text-white px-1 py-0.5 rounded text-[9px] uppercase tracking-wider">限时</span> 满120减2
          </div>
        </div>

        <h1 className="text-xl font-bold text-slate-900 mb-2">小七孔景区 <span className="text-slate-400 font-normal text-xs ml-2">刚刚浏览</span></h1>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-blue-600 font-bold text-lg">4.8</span>
          <div className="flex gap-1.5">
            <span className="bg-orange-50 text-orange-600 text-[10px] px-2 py-0.5 rounded-md border border-orange-100 font-semibold italic">状元榜 2025上榜景区</span>
            <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded-md border border-blue-100 font-semibold italic">扫街榜 景点榜第1名</span>
          </div>
        </div>

        <div className="text-xs text-slate-500 mb-5 flex items-center gap-2">
          <span className="text-emerald-500 font-bold">● 开园中</span> 
          <span className="text-slate-300">|</span> 
          08:00-16:00 
          <span className="text-slate-300">|</span> 
          优待政策 详情 <ChevronRight size={10} />
        </div>

        {/* Entrance List */}
        <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar text-xs">
          <div className="bg-blue-50/80 border border-blue-200 px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[130px] shadow-sm">
            <span className="font-bold text-slate-800 whitespace-nowrap">西门小车停车场</span>
            <span className="text-blue-400 text-[10px] mt-0.5">51%游客选择</span>
          </div>
          <div className="bg-slate-50 border border-transparent px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[100px]">
            <span className="font-bold text-slate-600">西门</span>
            <span className="text-slate-400 text-[10px] mt-0.5">22%到达</span>
          </div>
          <div className="bg-slate-50 border border-transparent px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[100px]">
            <span className="font-bold text-slate-600">东门</span>
            <span className="text-slate-400 text-[10px] mt-0.5">12%到达</span>
          </div>
        </div>

        {/* Ticket Minimal Card */}
        <div 
          className="bg-gradient-to-r from-orange-50 to-white border border-orange-100 rounded-2xl p-4 flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow"
          onClick={onNext}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-slate-800 text-sm">门票+观光车+景区险-成人票</span>
              <span className="text-[9px] font-bold text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded-full border border-orange-100">人气</span>
            </div>
            <p className="text-[11px] text-slate-400">年龄 19-65周岁, 建议提前1天预订...</p>
          </div>
          <div className="text-right ml-4">
            <div className="text-orange-600 font-bold text-xl flex items-baseline justify-end">
              <span className="text-xs font-normal">¥</span>170<span className="text-[10px] text-slate-300 font-normal ml-0.5">起</span>
            </div>
            <button className="bg-orange-600 text-white px-5 py-1.5 rounded-full text-xs font-bold mt-1.5 shadow-lg shadow-orange-100">订</button>
          </div>
        </div>
      </motion.div>

      {/* Tab Bar Container */}
      <TabBar />
    </div>
  );
};

// --- Screen 2: Detail Mode ---

const DetailScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="h-full w-full relative overflow-hidden bg-white">
      <DynamicIsland />
      <StatusBar light={true} />

      <div className="h-full overflow-y-auto no-scrollbar pb-32">
        {/* Gallery */}
        <div className="h-72 flex gap-0.5 relative">
          <div 
            className="flex-1 bg-cover bg-center" 
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1549130013-c461aee197aa?auto=format&fit=crop&q=80&w=600')",
            }} 
          />
          <div className="w-1/3 flex flex-col gap-0.5">
            <div 
              className="flex-1 bg-cover bg-center" 
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1590510326499-f4c396557a82?auto=format&fit=crop&q=80&w=400')",
              }} 
            />
            <div 
              className="flex-1 bg-cover bg-center relative" 
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1527549993586-dff825b37782?auto=format&fit=crop&q=80&w=400')",
              }}
            >
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-[10px] font-bold tracking-wider">照片 (100+)</div>
            </div>
          </div>
          
          {/* Header Controls */}
          <div className="absolute top-14 left-4 right-4 flex justify-between items-center z-20">
            <div className="w-9 h-9 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white" onClick={onBack}>
              <ChevronLeft size={22} />
            </div>
            <div className="flex gap-5 text-white pr-2 drop-shadow-md">
              <Search size={22} />
              <SquarePen size={22} />
              <MoreHorizontal size={22} />
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div className="px-5 pt-6 pb-4 bg-white -mt-6 rounded-t-[32px] relative z-20">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-black text-slate-900">小七孔景区</h1>
            <span className="text-slate-400 text-xs font-medium">刚刚浏览</span>
          </div>

          <div className="flex items-center gap-3 text-[13px] text-slate-500 mb-5">
            <div className="flex items-center gap-1 font-bold text-orange-500">
               <span className="text-lg">4.8</span>
               <span className="font-normal text-slate-400">/ 5</span>
            </div>
            <span className="w-px h-3 bg-slate-200" />
            <span>5096 评价</span>
            <span className="w-px h-3 bg-slate-200" />
            <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">5A 景区</span>
          </div>

          <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar">
            <div className="flex-shrink-0 flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1.5 rounded-lg text-xs border border-blue-100">
              <span className="font-black italic">状元榜</span> 2025 上榜景区 <ChevronRight size={10} />
            </div>
            <div className="flex-shrink-0 flex items-center gap-1.5 bg-orange-50 text-orange-700 px-2.5 py-1.5 rounded-lg text-xs border border-orange-100">
              <span className="font-black italic">扫街榜</span> 景点榜第1名 <ChevronRight size={10} />
            </div>
          </div>

          {/* Review Quote */}
          <div className="bg-slate-50 p-4 rounded-2xl flex gap-3 items-start mb-8 border border-slate-100">
            <span className="text-orange-400 text-3xl font-serif leading-none mt-1">“</span>
            <p className="text-[13px] leading-relaxed text-slate-700 font-medium">
              榜首景点果然名不虚传，卧龙潭水色像翡翠一样通透，小七孔桥倒影如画，一路瀑布溪流不断，空气特别清新。
            </p>
            <div className="flex -space-x-2 mt-auto">
              <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white" />
              <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white" />
            </div>
          </div>

          {/* Location / Info Section */}
          <div className="space-y-6">
            <div className="flex justify-between items-center group">
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 mb-1">驾车 243.5 公里 <span className="text-blue-500 ml-1">3 小时</span></p>
                <p className="text-[11px] text-slate-400 leading-tight">贵州省黔南布依族苗族自治州荔波县小七孔镇景区路6号</p>
              </div>
              <div className="flex gap-6 items-center pl-6 border-l border-slate-100 py-1">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-1">
                    <Map size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">地图</span>
                </div>
                <div className="flex flex-col items-center">
                   <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mb-1">
                    <Phone size={18} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">电话</span>
                </div>
              </div>
            </div>

            {/* Drone Notice */}
            <div className="bg-rose-50/70 p-3 rounded-xl flex items-center gap-3 border border-rose-100">
              <div className="bg-rose-500 text-white p-1 rounded-full">
                <Megaphone size={12} fill="currentColor" />
              </div>
              <p className="text-[11px] text-rose-700 flex-1 font-medium">小七孔景区入园须知：景区内无人机全区域禁飞！</p>
              <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">7条内容 <ChevronRight size={10} className="inline ml-1" /></span>
            </div>

            {/* Coupons */}
            <div>
              <div className="flex justify-between items-center mb-3">
                 <h2 className="font-bold text-slate-900">景区特惠红包 <span className="text-rose-500 text-[10px] font-black ml-1 uppercase">免费领</span></h2>
                 <span className="text-[10px] text-slate-300 font-bold">01:40:28 后失效 {"&gt;"}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-rose-200 rounded-2xl p-3 flex flex-col items-start gap-1 bg-rose-50/20 relative overflow-hidden">
                  <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-md font-black uppercase">扫街券</span>
                  <div className="text-rose-500 font-black text-sm">已膨胀 ¥4</div>
                  <span className="text-[9px] text-slate-400 font-bold">满 200 减 4</span>
                </div>
                <div className="border border-rose-200 rounded-2xl p-3 flex flex-col items-start gap-1 bg-rose-50/20">
                  <span className="bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-md font-black uppercase">扫街券</span>
                  <div className="text-rose-500 font-black text-sm">已膨胀 ¥2</div>
                  <span className="text-[9px] text-slate-400 font-bold">满 120 减 2</span>
                </div>
              </div>
            </div>

            {/* Ticket Section Head */}
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-1">
              {["可订今日", "可订明日", "指定日期"].map((tag, i) => (
                <div key={tag} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${i === 2 ? 'bg-slate-100 text-slate-700 flex items-center gap-1.5' : 'bg-slate-100 text-slate-700'}`}>
                  {tag} {i === 2 && <ChevronRight size={10} className="rotate-90" />}
                </div>
              ))}
            </div>

            {/* Detailed Ticket Card */}
            <div className="border border-orange-200 rounded-3xl p-5 mb-10 bg-gradient-to-br from-orange-50/30 to-white shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 pr-6">
                    <div className="flex items-center gap-2 mb-2">
                       <h3 className="font-black text-slate-900">门票 + 观光车 + 景区险-成人票</h3>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed mb-3">年龄 19周岁 (含) ~ 65周岁 (不含) (按生日计算年龄, 有效身份证件)...</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[10px] font-bold text-blue-500 mb-4">
                       <span className="flex items-center gap-1">● 随买随用</span>
                       <span className="flex items-center gap-1">● 快速出票</span>
                       <span className="flex items-center gap-1">● 随时退</span>
                    </div>
                    <div className="flex items-center gap-1.5 opacity-60">
                      <div className="w-3.5 h-3.5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] text-white italic">C</div>
                      <span className="text-[10px] font-bold text-slate-400">携程自营 · 正品保证</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-orange-600 font-black text-3xl flex items-baseline justify-end mb-3">
                       <span className="text-sm font-normal mr-0.5">¥</span>170<span className="text-xs font-normal text-slate-300 ml-1">起</span>
                    </div>
                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      className="bg-orange-600 text-white w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-xl shadow-orange-100 group"
                    >
                      <span className="font-black text-xl mb-0.5">订</span>
                      <span className="text-[9px] font-bold opacity-80 group-hover:opacity-100">极速入园</span>
                    </motion.button>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      <TabBar detail={true} />
    </div>
  );
};

// --- Tab Bar Component (Consistent Bottom) ---

const TabBar = ({ detail = false }: { detail?: boolean }) => (
  <div className="absolute bottom-0 w-full h-24 backdrop-blur-3xl bg-white/80 border-t border-slate-100 flex items-center justify-around px-4 pb-8 z-[60]">
    <div className="flex flex-col items-center gap-1 text-slate-900 group cursor-pointer">
      <Search size={22} strokeWidth={detail ? 2.5 : 2} className={detail ? 'text-slate-900' : 'text-slate-400'} />
      <span className="text-[10px] font-bold">周边</span>
    </div>
    <div className="flex flex-col items-center gap-1 text-slate-400 group cursor-pointer">
      <Star size={22} strokeWidth={2} />
      <span className="text-[10px] font-bold">10万+</span>
    </div>
    <div className="flex flex-col items-center gap-1 text-slate-400 group cursor-pointer">
      <Share size={22} strokeWidth={2} />
      <span className="text-[10px] font-bold">分享</span>
    </div>
    { !detail && (
      <div className="flex flex-col items-center gap-1 text-slate-400 group cursor-pointer">
        <Hotel size={22} strokeWidth={2} />
        <span className="text-[10px] font-bold">酒店</span>
      </div>
    )}
    
    <div className={`flex items-center gap-2 bg-slate-100 px-6 py-3 rounded-full transition-all hover:bg-slate-200 cursor-pointer ${detail ? 'ml-0' : 'ml-2'}`}>
      <Navigation size={18} className="text-slate-900" fill="currentColor" />
      <span className="font-bold text-slate-900 text-sm">导航</span>
    </div>
    <div className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all cursor-pointer">
      路线
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'map' | 'detail'>('map');

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col md:flex-row items-center justify-center gap-12 p-8 overflow-y-auto">
      {/* Container to maintain Phone Aspect Ratio in Desktop View */}
      <div className="phone-container relative">
        <div 
          className="phone-frame w-[414px] h-[896px] bg-white rounded-[55px] shadow-[0_0_0_12px_#1F1F1F,0_0_0_15px_#333,0_30px_60px_rgba(0,0,0,0.3)] relative overflow-hidden transform scale-[0.85] md:scale-100 origin-center"
          style={{ transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
        >
          <AnimatePresence mode="wait">
            {currentScreen === 'map' ? (
              <motion.div 
                key="map"
                initial={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                <MapScreen onNext={() => setCurrentScreen('detail')} />
              </motion.div>
            ) : (
              <motion.div 
                key="detail"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                <DetailScreen onBack={() => setCurrentScreen('map')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Toggle Tooltip */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-slate-400 text-xs font-bold font-mono tracking-widest uppercase">
          {currentScreen.toUpperCase()} VIEW
        </div>
      </div>

      {/* Instructional Panel for Desktop */}
      <div className="hidden lg:flex flex-col gap-8 max-w-sm">
        <div className="space-y-4">
          <h2 className="text-3xl font-black text-slate-900 leading-tight">Xiaoqikong<br /><span className="text-blue-600">Travel UI</span></h2>
          <p className="text-slate-500 text-sm leading-relaxed font-medium">
            This prototype demonstrates a high-fidelity mobile experience for booking and navigating the Little Seven Holes scenic area.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-[10px]">1</span>
            Interactive Flow
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Click on <b>"小七孔景区"</b> or the <b>"立即购票"</b> marker on the map to switch to the detail view. 
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px]">2</span>
            Aesthetic System
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Utilizing <b>Recipe 4 & 12</b> principles: Bold typography anchored by Inter, precise grid-like spacing, and premium blur effects.
          </p>
        </div>
      </div>
    </div>
  );
}
