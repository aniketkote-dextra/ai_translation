import React, { useState } from 'react';
import {
 FileText, BarChart2, Settings, User,
 CheckCircle, AlertTriangle, XCircle, Search, Clock,
 ChevronRight, Download, Send, FileCheck,
 Check, Eye, MessageSquare, ArrowRight,
 ShieldCheck, HelpCircle, ChevronDown, ChevronUp,
 Languages, Crosshair, ListOrdered, ScanText, X
} from 'lucide-react';


// --- MAIN APP CONTAINER ---
export default function OptimusApp() {
 const [currentScreen, setCurrentScreen] = useState('dashboard');
 const [activeModal, setActiveModal] = useState(null);


 const navigateTo = (screen) => {
   if (screen.startsWith('review-')) {
     setActiveModal(screen);
   } else {
     setActiveModal(null);
     setCurrentScreen(screen);
     window.scrollTo(0, 0);
   }
 };


 const closeModal = () => {
   setActiveModal(null);
 };


 return (
   <div className="min-h-screen bg-white font-sans text-[#333333] relative">
     <TopNavigation navigateTo={navigateTo} />
     <PrototypeNavRibbon navigateTo={navigateTo} currentScreen={currentScreen} activeModal={activeModal} />
     <AppHeader navigateTo={navigateTo} currentScreen={currentScreen} />
    
     <main className="max-w-[1600px] mx-auto p-4 pb-24">
       {currentScreen === 'dashboard' && <Screen1Dashboard navigateTo={navigateTo} />}
       {currentScreen === 'summary-ev2041' && <Screen4AuditTrail navigateTo={navigateTo} />}
     </main>


     {/* MODAL OVERLAYS */}
     {activeModal && (
       <ModalWrapper onClose={closeModal}>
         {activeModal === 'review-ev2041' && <Screen2ReviewDetail navigateTo={navigateTo} onClose={closeModal} />}
         {activeModal === 'review-ev2039' && <Screen3TargetedView navigateTo={navigateTo} onClose={closeModal} />}
         {activeModal === 'review-ev2039-side' && <Screen3BSideBySide navigateTo={navigateTo} onClose={closeModal} />}
       </ModalWrapper>
     )}
   </div>
 );
}


// --- COMPONENTS ---


function ModalWrapper({ children, onClose }) {
 return (
   <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
     <div className="bg-white rounded-lg shadow-2xl w-full max-w-[1500px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 relative">
       <button
         onClick={onClose}
         className="absolute top-4 right-4 z-20 p-2 bg-gray-100 hover:bg-gray-200 hover:text-red-600 rounded-full text-gray-600 transition-colors"
       >
         <X size={20} strokeWidth={2.5} />
       </button>
       <div className="w-full h-full p-6 overflow-y-auto">
         {children}
       </div>
     </div>
   </div>
 );
}


function PrototypeNavRibbon({ navigateTo, currentScreen, activeModal }) {
 return (
   <div className="bg-[#262626] border-b border-[#111] shadow-sm z-30 relative sticky top-8">
     <div className="max-w-[1600px] mx-auto px-4 h-10 flex items-center gap-2 overflow-x-auto custom-scrollbar">
       <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8DC63F] animate-pulse"></span>
          Prototype Views:
       </div>
       <RibbonItem label="1. Job Queue (Dashboard)" active={currentScreen === 'dashboard' && !activeModal} onClick={() => navigateTo('dashboard')} />
       <RibbonItem label="2. Detail (Pass)" active={activeModal === 'review-ev2041'} onClick={() => navigateTo('review-ev2041')} activeColor="text-[#8DC63F]" />
       <RibbonItem label="3. Targeted View (Unclear)" active={activeModal === 'review-ev2039'} onClick={() => navigateTo('review-ev2039')} activeColor="text-[#F5A623]" />
       <RibbonItem label="3B. Side-by-Side" active={activeModal === 'review-ev2039-side'} onClick={() => navigateTo('review-ev2039-side')} activeColor="text-blue-400" />
       <RibbonItem label="4. Audit Trail" active={currentScreen === 'summary-ev2041'} onClick={() => navigateTo('summary-ev2041')} />
     </div>
   </div>
 );
}


function RibbonItem({ label, active, onClick, activeColor = "text-white" }) {
 return (
   <button
     onClick={onClick}
     className={`px-3 py-1 text-xs rounded transition-colors whitespace-nowrap font-medium ${
       active ? `bg-[#404040] ${activeColor}` : 'text-gray-400 hover:bg-[#333333] hover:text-gray-200'
     }`}
   >
     {label}
   </button>
 );
}


function TopNavigation({ navigateTo }) {
 return (
   <header className="bg-[#821674] text-white sticky top-0 z-40 shadow-md">
     <div className="max-w-[1600px] mx-auto px-4 h-8 flex items-center justify-between text-[11px] font-medium">
      
       {/* Dense Nav Links */}
       <nav className="flex items-center space-x-4">
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1" onClick={() => navigateTo('dashboard')}>Home <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Factory audits <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Inspections <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Supply chain <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Company list <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Library <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Reports <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">MAC <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Settings <ChevronDown size={10}/></button>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">User Admin <ChevronDown size={10}/></button>
       </nav>


       {/* Search & User */}
       <div className="flex items-center gap-4">
         <div className="relative">
           <input type="text" placeholder="Quick Search..." className="text-gray-800 text-[10px] px-2 py-0.5 rounded w-40 focus:outline-none" />
           <Search size={10} className="absolute right-1.5 top-1 text-gray-500" />
         </div>
         <span className="flex items-center gap-1"><User size={10}/> smitchell (Verisio)</span>
         <div className="w-px h-3 bg-white/30"></div>
         <button className="hover:text-gray-200 transition-colors flex items-center gap-1">Language <ChevronDown size={10}/></button>
       </div>
     </div>
   </header>
 );
}


function AppHeader({ navigateTo, currentScreen }) {
 return (
   <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-end justify-between border-b border-gray-200 bg-white">
     <div className="flex items-center gap-6">
       {/* Logo matching screenshot */}
       <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('dashboard')}>
         <div className="flex -space-x-1.5">
           <div className="w-3 h-6 bg-[#63226a] transform skew-x-12 rounded-sm"></div>
           <div className="w-3 h-6 bg-[#4ba3d1] transform skew-x-12 rounded-sm -translate-y-1"></div>
           <div className="w-3 h-6 bg-[#8DC63F] transform skew-x-12 rounded-sm -translate-y-2"></div>
         </div>
         <div className="flex flex-col">
           <div className="font-bold text-2xl leading-none tracking-widest text-gray-800">OPTIMUS</div>
           <div className="text-[10px] font-bold text-gray-500 tracking-[0.2em] leading-none mt-1">BY VERISIO</div>
         </div>
       </div>
      
       {/* Screen Title */}
       <h1 className="text-xl font-bold text-[#333333] ml-4 border-l-2 border-gray-300 pl-4">
         {currentScreen === 'dashboard' ? 'Job Queue for AI Evidence Review' : 'Submission Summary'}
       </h1>
     </div>


     {currentScreen === 'dashboard' && (
       <div className="flex gap-2">
         <button className="bg-[#0055A5] text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-[#004080]">Jump to top <ChevronUp size={12}/></button>
         <button className="bg-[#0055A5] text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 hover:bg-[#004080]">Jump to end <ChevronDown size={12}/></button>
       </div>
     )}
   </div>
 );
}


// --- SCREEN 1: DASHBOARD (Reskinned to Job Queue) ---
function Screen1Dashboard({ navigateTo }) {
 return (
   <div className="animate-in fade-in duration-500">
    
     {/* Dense Filter Section */}
     <div className="bg-[#f5f5f5] border border-gray-300 p-3 mb-4 rounded-sm text-xs text-gray-700">
       <div className="grid grid-cols-6 gap-x-4 gap-y-2 mb-3">
          <div><label className="block mb-0.5 font-semibold">Job Number</label><input type="text" className="w-full border border-gray-300 p-1" /></div>
          <div><label className="block mb-0.5 font-semibold">Project Reference No.</label><input type="text" className="w-full border border-gray-300 p-1" /></div>
          <div>
            <label className="block mb-0.5 font-semibold">NC Status</label>
            <select className="w-full border border-gray-300 p-1 bg-white">
              <option>Open</option>
              <option>Closed</option>
              <option>Progress Made</option>
            </select>
          </div>
          <div>
            <label className="block mb-0.5 font-semibold">NC Category</label>
            <select className="w-full border border-gray-300 p-1 bg-white"><option>Factory</option></select>
          </div>
          <div><label className="block mb-0.5 font-semibold">Customer</label><select className="w-full border border-gray-300 p-1 bg-white"></select></div>
          <div><label className="block mb-0.5 font-semibold">Supplier</label><select className="w-full border border-gray-300 p-1 bg-white"></select></div>
       </div>
       <div className="grid grid-cols-6 gap-x-4 gap-y-2 mb-4">
          <div><label className="block mb-0.5 font-semibold">Factory Code</label><input type="text" className="w-full border border-gray-300 p-1" /></div>
          <div><label className="block mb-0.5 font-semibold">Factory Country</label><select className="w-full border border-gray-300 p-1 bg-white"></select></div>
          <div><label className="block mb-0.5 font-semibold">NC Managed By</label><select className="w-full border border-gray-300 p-1 bg-white"></select></div>
          <div>
            <label className="block mb-0.5 font-semibold">Timescale</label>
            <select className="w-full border border-gray-300 p-1 bg-white"><option>Immediate</option></select>
          </div>
          <div><label className="block mb-0.5 font-semibold">Severity</label><select className="w-full border border-gray-300 p-1 bg-white"></select></div>
          <div><label className="block mb-0.5 font-semibold">Follow Up Date</label><input type="date" className="w-full border border-gray-300 p-1" /></div>
       </div>


       {/* Legends / Status Checkboxes */}
       <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-gray-300">
          <div className="flex items-center gap-2">
            <span className="font-semibold mr-2">Current grading:</span>
            <LegendBadge color="bg-black" text="Zero tolerance" />
            <LegendBadge color="bg-[#800080]" text="Critical" />
            <LegendBadge color="bg-[#E52222]" text="High risk" />
            <LegendBadge color="bg-[#F59E0B]" text="Medium risk" />
            <LegendBadge color="bg-[#10B981]" text="Low risk" />
            <LegendBadge color="bg-gray-500" text="Ungraded" />
          </div>
          <div className="flex items-center gap-2">
            <LegendBadge color="bg-[#8B4513]" text="New record" />
            <LegendBadge color="bg-[#8B0000]" text="Sent to supplier to complete" />
            <LegendBadge color="bg-[#228B22]" text="Sent for review/grading" />
            <LegendBadge color="bg-[#32CD32]" text="Graded/Reviewed" />
            <LegendBadge color="bg-[#007BFF]" text="NC in progress" />
            <LegendBadge color="bg-[#008080]" text="Addressed (Clients min reqs)" />
            <LegendBadge color="bg-[#00CED1]" text="Met full requirements / closed" />
            <LegendBadge color="bg-[#FFD700]" text="On Hold" textColor="text-black" />
            <LegendBadge color="bg-[#A9A9A9]" text="Cancel" />
            <LegendBadge color="bg-black" text="Job Closed" />
          </div>
       </div>
      
       <div className="mt-4 flex gap-2">
          <button className="bg-[#821674] text-white px-6 py-1 font-bold text-xs hover:bg-[#68125d]">Search</button>
          <button className="bg-[#821674] text-white px-6 py-1 font-bold text-xs hover:bg-[#68125d]">Reset</button>
       </div>
     </div>


     <div className="text-[11px] font-bold text-[#821674] mb-1">Job Queue: 184 AI NC issues from 32 Jobs.</div>


     {/* Main Table Matching Screenshot Style */}
     <div className="border border-gray-300 overflow-x-auto bg-white">
       <table className="w-full text-left border-collapse text-[11px]">
         <thead>
           <tr className="bg-[#821674] text-white font-bold leading-tight">
             <th className="p-2 border border-gray-400 w-24">Job Number</th>
             <th className="p-2 border border-gray-400 w-28">Status</th>
             <th className="p-2 border border-gray-400 w-24">Current grading</th>
             <th className="p-2 border border-gray-400 w-32">Customer</th>
             <th className="p-2 border border-gray-400 w-40">Factory</th>
             <th className="p-2 border border-gray-400 w-16">NC Count</th>
             <th className="p-2 border border-gray-400 w-16 text-center">Lang</th>
             <th className="p-2 border border-gray-400">Issue / Non-Conformance Point</th>
             <th className="p-2 border border-gray-400 w-28 text-center">AI Recommendation</th>
             <th className="p-2 border border-gray-400 w-20 text-center">Action</th>
           </tr>
         </thead>
         <tbody className="align-top divide-y divide-gray-300">
           <TableRow
             id="BSC234500125" status="NC in progress" statusColor="bg-[#007BFF]"
             grading="High risk" gradingColor="bg-[#E52222]"
             customer="Brincos Group Limited" factory="Infor Recycling" ncCount="7" lang="Mandarin" langFlag="🌐"
             issue="Based on document review and management interview, the factory did not provide the Annual Fire Safety Certificate (dated within last 12 months) with required inspector signatures and proper site address."
             aiRec="Pass" aiConf="94%"
             onAction={() => navigateTo('review-ev2041')}
           />
           <TableRow
             id="BSC24012227" status="Addressed (Clients minimum requirements)" statusColor="bg-[#008080]"
             grading="Medium risk" gradingColor="bg-[#F59E0B]"
             customer="Brincos Group Limited" factory="Zhengzhou City Deli Tech" ncCount="3" lang="Urdu" langFlag="🌐"
             issue="Based on document review, worker interview and factory tour, the main auditee partially respected this principle because the factory provided employee safety training logs but the completion date was illegible."
             aiRec="Unclear" aiConf="45%"
             onAction={() => navigateTo('review-ev2039')}
           />
           <TableRow
             id="BSC23569834" status="NC in progress" statusColor="bg-[#007BFF]"
             grading="High risk" gradingColor="bg-[#E52222]"
             customer="Brincos Group Limited" factory="Longgang Wuhu Stationery Co.Ltd" ncCount="13" lang="English"
             issue="Based on management and worker interviews, document review and onsite observation, the factory did not post warning signs of high temperature nearby the water drinking area. Management representative declared they did not inspect it."
             aiRec="Fail" aiConf="88%"
             onAction={() => alert('Mockup limit reached. View BSC234500125 or BSC24012227.')}
           />
         </tbody>
       </table>
     </div>
   </div>
 );
}


function LegendBadge({ color, text, textColor = "text-white" }) {
 return (
   <label className="flex items-center gap-1 cursor-pointer">
     <input type="checkbox" className="accent-[#821674]" defaultChecked />
     <span className={`${color} ${textColor} text-[10px] px-2 py-0.5 rounded-sm border border-gray-400 font-bold whitespace-nowrap`}>
       {text}
     </span>
   </label>
 );
}


function TableRow({ id, status, statusColor, grading, gradingColor, customer, factory, ncCount, lang, langFlag, issue, aiRec, aiConf, onAction }) {
 const getRecBadge = () => {
   if (aiRec === 'Pass') return <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#8DC63F]/10 text-[#5a8226] border border-[#8DC63F]/30"><CheckCircle size={10}/> PASS</span>;
   if (aiRec === 'Unclear') return <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#F5A623]/10 text-[#d48c1a] border border-[#F5A623]/30"><AlertTriangle size={10}/> UNCLEAR</span>;
   if (aiRec === 'Fail') return <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#D0021B]/10 text-[#b30015] border border-[#D0021B]/30"><XCircle size={10}/> FAIL</span>;
 };


 return (
   <tr className="hover:bg-gray-50 bg-white">
     <td className="p-2 border border-gray-300 font-bold text-gray-800 break-all">{id}</td>
     <td className={`${statusColor} p-2 border border-gray-300 text-white font-bold leading-tight`}>{status}</td>
     <td className={`${gradingColor} p-2 border border-gray-300 text-white font-bold text-center`}>{grading}</td>
     <td className="p-2 border border-gray-300 leading-tight">{customer}</td>
     <td className="p-2 border border-gray-300 leading-tight">{factory}</td>
     <td className="p-2 border border-gray-300 text-center font-semibold">{ncCount}</td>
     <td className="p-2 border border-gray-300 text-center whitespace-nowrap">
       {langFlag && <span className="mr-0.5 text-blue-600 font-bold">{langFlag}</span>} {lang}
     </td>
     <td className="p-2 border border-gray-300 text-gray-700 leading-snug">{issue}</td>
     <td className="p-2 border border-gray-300 text-center bg-gray-50">
       <div className="flex flex-col items-center gap-1">
         {getRecBadge()}
         <span className="text-[9px] text-gray-500 font-bold">Conf: {aiConf}</span>
       </div>
     </td>
     <td className="p-2 border border-gray-300 text-center bg-gray-50">
       <button
         onClick={onAction}
         className="bg-white border border-[#821674] text-[#821674] hover:bg-[#821674] hover:text-white px-3 py-1 rounded shadow-sm text-[10px] font-bold transition-colors w-full"
       >
         Review Evidence
       </button>
     </td>
   </tr>
 );
}


// --- MODAL: SCREEN 2: REVIEW DETAIL (PASS - MANDARIN) ---
function Screen2ReviewDetail({ navigateTo, onClose }) {
 return (
   <div className="flex flex-col h-[calc(90vh-50px)] min-h-[600px]">
     <div className="flex items-center gap-2 text-sm text-[#821674] mb-4 font-bold">
       <span className="text-[#333333] text-lg">AI Evidence Review: Job BSC234500125</span>
     </div>


     <div className="flex flex-col lg:flex-row gap-6 flex-grow overflow-hidden">
      
       {/* LEFT PANEL: Document Viewer */}
       <div className="w-full lg:w-[40%] bg-white rounded shadow border border-gray-300 flex flex-col overflow-hidden">
         <div className="p-3 border-b border-gray-300 bg-gray-100 flex justify-between items-start">
           <div>
             <h2 className="font-bold text-[#333333] flex items-center gap-2 text-sm">
               <FileCheck size={16} className="text-[#821674]"/> 消防安全证书_2025.pdf
             </h2>
           </div>
           <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold border border-blue-300">
             <Languages size={10}/> Mandarin (Simp)
           </span>
         </div>
        
         <div className="flex-grow bg-[#525659] relative p-6 overflow-y-auto custom-scrollbar">
           {/* Mock PDF Content (Mandarin) */}
           <div className="bg-white shadow-xl rounded w-full min-h-full p-8 mx-auto flex flex-col relative">
              <div className="border-b-2 border-gray-800 pb-4 mb-6 flex justify-between items-center">
                 <div>
                   <h1 className="text-2xl font-serif font-bold text-gray-800">消防安全证书</h1>
                   <p className="text-sm font-sans text-gray-500 mt-1">官方检查文件</p>
                 </div>
                 <div className="w-16 h-16 border-4 border-red-800 rounded-full flex items-center justify-center text-red-800 font-bold rotate-[15deg] opacity-70">
                   已批准
                 </div>
              </div>
              <div className="space-y-4 font-sans text-sm text-gray-700 leading-loose">
                 <p><strong className="text-gray-900">企业名称:</strong> Nexus Holdings 控股公司</p>
                 <p><strong className="text-gray-900">注册地址:</strong> 工业大道442号，第9区</p>
                 <p><strong className="text-gray-900">检查日期:</strong> 2025年10月12日</p>
                 <p><strong className="text-gray-900">有效期至:</strong> 2026年10月11日</p>
                 <div className="bg-gray-50 p-4 border border-gray-200 mt-6 rounded">
                   <p className="font-bold mb-2">检查结果:</p>
                   <ul className="list-disc pl-5 space-y-2">
                     <li>所有灭火器均已配备且功能正常。</li>
                     <li>紧急出口畅通无阻。</li>
                     <li>自动喷水灭火系统已测试并投入运行。</li>
                   </ul>
                 </div>
                 <div className="mt-12 pt-6 border-t border-gray-300 flex justify-between items-end">
                   <div>
                     <p className="mb-8"><strong className="text-gray-900">检查员签名:</strong></p>
                     <p className="font-serif text-2xl border-b border-gray-400 inline-block w-32 mb-1">张伟</p>
                     <p className="text-xs text-gray-500">首席消防官 张伟</p>
                   </div>
                 </div>
              </div>
           </div>
         </div>
       </div>


       {/* RIGHT PANEL: AI Analysis Results */}
       <div className="w-full lg:w-[60%] flex flex-col gap-4 overflow-hidden">
        
         <div className="flex flex-col gap-3 flex-shrink-0">
           {/* Language Banner */}
           <div className="bg-blue-50 border border-blue-200 rounded p-3 flex items-start gap-3 shadow-sm">
             <ScanText size={20} className="text-blue-600 mt-0.5 flex-shrink-0"/>
             <p className="text-xs text-blue-900 leading-snug">
               <span className="font-bold text-sm">🌐 Document Language Detected: Mandarin (Simplified)</span><br/>
               Criteria-targeted extraction applied. The AI did not translate the full document; only compliance-relevant sections have been extracted and translated.
             </p>
           </div>


           <div className="bg-white rounded shadow border border-gray-300 p-5">
             <div className="flex justify-between items-start mb-4">
               <div>
                 <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Compliance Issue / NC Point</h3>
                 <h2 className="text-lg font-bold text-[#333333]">Fire Safety Inspection</h2>
                 <p className="text-sm text-gray-500 mt-1">Guideline: Annual Certificate Required</p>
               </div>
               <div className="flex flex-col items-end">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">AI Recommendation</div>
                  <div className="bg-[#8DC63F] text-white px-5 py-2 rounded flex items-center gap-3 shadow border border-[#7ab135]">
                    <CheckCircle size={24} strokeWidth={2.5}/>
                    <div>
                      <div className="text-xl font-black leading-none tracking-tight">PASS</div>
                      <div className="text-[9px] font-bold uppercase opacity-90 mt-0.5">94% Confidence</div>
                    </div>
                  </div>
               </div>
             </div>
             <AIProcessingLog lang="Mandarin (Simplified)" pages="2" loaded="4" extracted="4" translated="4" time="3.1s" />
           </div>
         </div>


         {/* Detailed Findings Scrollable Area */}
         <div className="bg-white rounded shadow border border-gray-300 p-0 flex-grow overflow-y-auto flex flex-col custom-scrollbar">
           <div className="p-3 border-b border-gray-300 bg-[#f5f5f5] sticky top-0 z-10 flex justify-between items-center">
              <h3 className="text-xs font-bold text-[#333333] flex items-center gap-2">
                <Crosshair size={14} className="text-[#821674]" /> Criteria Matching & Extracted Evidence
              </h3>
              <span className="text-[10px] text-gray-500 font-bold">4 of 4 checked</span>
           </div>
          
           <div className="p-4 space-y-4">
             <DetailedFindingRow
               status="pass" criterion="Certificate must be dated within the last 12 months." origLang="Mandarin"
               original="检查日期: 2025年10月12日" translated="Inspection Date: October 12, 2025" location="Page 1, Header" defaultOpen={true}
             />
             <DetailedFindingRow
               status="pass" criterion="Must reference the correct registered site address." origLang="Mandarin"
               original="注册地址: 工业大道442号，第9区" translated="Registered Address: 442 Industrial Avenue, Sector 9" location="Page 1, Header"
             />
             <DetailedFindingRow
               status="pass" criterion="Must include an authorized inspector signature." origLang="Mandarin"
               original="检查员签名: 张伟" translated="Inspector Signature: Zhang Wei" location="Page 1, Footer Block"
             />
             <DetailedFindingRow
               status="pass" criterion="Overall status indicated as compliant/functional." origLang="Mandarin"
               original="所有灭火器均已配备且功能正常。" translated="All fire extinguishers are equipped and functional." location="Page 1, Results"
             />
           </div>
         </div>


         <div className="bg-[#f5f5f5] rounded shadow border border-gray-300 p-4 flex-shrink-0">
           <h3 className="text-xs font-bold text-[#333333] mb-2">Reviewer Action / Next Steps</h3>
           <textarea placeholder="Add mandatory verification notes here..." className="w-full border border-gray-300 rounded p-2 text-xs focus:outline-none focus:border-[#821674] mb-3 h-16"></textarea>
          
           {/* ACTION BAR WITH PROTOTYPE NEXT BUTTON */}
           <div className="flex gap-2 items-center">
             <button onClick={() => navigateTo('summary-ev2041')} className="flex-1 bg-[#821674] hover:bg-[#68125d] text-white py-2 rounded text-sm font-bold transition-colors">
               Approve & Close NC
             </button>
             <button className="flex-1 bg-white hover:bg-gray-100 border border-gray-400 text-[#333333] py-2 rounded text-sm font-bold transition-colors">
               Override Grading
             </button>
             <div className="w-px h-8 bg-gray-300 mx-2"></div>
             <button
               onClick={() => navigateTo('review-ev2039')}
               className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 py-2 px-4 rounded text-sm font-bold transition-colors flex items-center gap-1 whitespace-nowrap"
             >
               Next Demo <ArrowRight size={14}/>
             </button>
           </div>


         </div>


       </div>
     </div>
   </div>
 );
}


// --- MODAL: SCREEN 3: TARGETED EXTRACTION VIEW (UNCLEAR - URDU) ---
function Screen3TargetedView({ navigateTo, onClose }) {
 return (
   <div className="flex flex-col h-[calc(90vh-50px)] min-h-[600px]">
     <div className="flex items-center justify-between mb-4">
       <div className="flex items-center gap-2 text-sm text-[#821674] font-bold">
         <span className="text-[#333333] text-lg">AI Evidence Review: Job BSC24012227</span>
       </div>
       <button onClick={() => navigateTo('review-ev2039-side')} className="bg-white border border-[#821674] text-[#821674] px-3 py-1.5 rounded text-xs font-bold flex items-center gap-2 shadow-sm hover:bg-[#821674] hover:text-white transition-colors">
         <ListOrdered size={14}/> Open Side-by-Side View
       </button>
     </div>


     <div className="flex flex-col lg:flex-row gap-6 flex-grow overflow-hidden">
      
       {/* LEFT PANEL */}
       <div className="w-full lg:w-[40%] bg-white rounded shadow border border-gray-300 flex flex-col overflow-hidden">
         <div className="p-3 border-b border-gray-300 bg-gray-100 flex justify-between items-center">
           <h2 className="font-bold text-[#333333] flex items-center gap-2 text-sm">
             <FileText size={16} className="text-gray-500"/> Training_Record_Oct.pdf
           </h2>
           <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold border border-blue-300">
             <Languages size={10}/> Urdu
           </span>
         </div>
        
         <div className="bg-[#2d2d2d] text-gray-300 text-[10px] px-3 py-1.5 flex items-center justify-center gap-2 font-semibold">
           <ScanText size={12}/> Highlighted regions were extracted and translated. Unshaded areas bypassed.
         </div>


         <div className="flex-grow bg-[#525659] relative p-6 overflow-y-auto custom-scrollbar flex flex-col items-center">
           {/* Mock Highlighted PDF (Urdu) */}
           <div className="bg-white shadow-xl rounded w-full min-h-[600px] p-8 relative font-sans" dir="rtl">
              <div className="border-b-2 border-gray-300 pb-4 mb-6">
                 <h1 className="text-2xl font-bold text-gray-800">ملازم کی حفاظتی تربیت کا ریکارڈ</h1>
                 <p className="text-sm text-gray-500 mt-1">اندرونی انسانی وسائل کی دستاویز</p>
              </div>
             
              <div className="relative mb-6">
                <div className="absolute -inset-2 bg-[#8DC63F]/20 border border-[#8DC63F] rounded z-0"></div>
                <div className="relative z-10 text-gray-800 text-sm">
                  <p><strong>کمپنی:</strong> گلوبل ٹریڈ ایس آر ایل</p>
                  <p><strong>ملازم کا نام:</strong> علی خان</p>
                </div>
              </div>
             
              <div className="relative mb-6 mt-8">
                <div className="absolute -inset-2 bg-[#8DC63F]/20 border border-[#8DC63F] rounded z-0"></div>
                <div className="relative z-10 text-gray-800 text-sm">
                  <p className="font-bold mb-1">تربیتی ماڈیولز:</p>
                  <ul className="list-disc pr-5 space-y-1">
                    <li>M1: بھاری وزن اٹھانے کے پروٹوکول</li>
                  </ul>
                </div>
              </div>


              <div className="relative mb-12 mt-12">
                <div className="absolute -inset-2 bg-[#F5A623]/20 border border-[#F5A623] rounded z-0"></div>
                <div className="relative z-10 flex items-center gap-4 text-sm">
                  <div className="text-gray-800">
                    <p><strong>تاریخ تکمیل:</strong> <span className="opacity-40 blur-[1px]">10/??/2025</span></p>
                  </div>
                  <div className="w-16 h-8 bg-gray-300/40 rounded-full blur-[2px] -ml-12 mt-2"></div>
                </div>
              </div>
           </div>


           <div className="mt-4 bg-white p-2 rounded shadow border border-gray-300 text-[10px] w-full flex justify-between items-center">
             <span className="font-bold text-gray-600">Legend:</span>
             <div className="flex gap-4">
               <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 bg-[#8DC63F]/40 border border-[#8DC63F]"></div> Met</div>
               <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 bg-[#D0021B]/40 border border-[#D0021B]"></div> Not Met</div>
               <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 bg-[#F5A623]/40 border border-[#F5A623]"></div> Unclear</div>
             </div>
           </div>
         </div>
       </div>


       {/* RIGHT PANEL: AI Analysis Results (UNCLEAR) */}
       <div className="w-full lg:w-[60%] flex flex-col gap-4 overflow-hidden">
         <div className="bg-white rounded shadow border border-gray-300 p-5 flex-shrink-0">
           <div className="flex justify-between items-start">
             <div>
               <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Compliance Issue / NC Point</h3>
               <h2 className="text-lg font-bold text-[#333333]">Employee Training Records</h2>
               <p className="text-sm text-gray-500 mt-1">Guideline: Safety Training Completion Log</p>
             </div>
             <div className="flex flex-col items-end">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">AI Recommendation</div>
                <div className="bg-[#F5A623] text-white px-5 py-2 rounded flex items-center gap-3 shadow border border-[#d48c1a]">
                  <AlertTriangle size={24} strokeWidth={2.5}/>
                  <div>
                    <div className="text-xl font-black leading-none tracking-tight">UNCLEAR</div>
                    <div className="text-[9px] font-bold uppercase opacity-90 mt-0.5">45% Confidence</div>
                  </div>
                </div>
             </div>
           </div>
         </div>


         <div className="bg-white rounded shadow border border-gray-300 p-0 flex-grow overflow-y-auto flex flex-col custom-scrollbar">
           <div className="p-4 space-y-4">
             <DetailedFindingRow
               status="pass" criterion="Document must clearly identify the employee name." origLang="Urdu"
               original="ملازم کا نام: علی خان" translated="Employee Name: Ali Khan" location="Page 1, Top"
             />
             <DetailedFindingRow
               status="warning" criterion="Must clearly state the completion date (within last 6 months)." origLang="Urdu"
               original="تاریخ تکمیل: 10/??/2025 [Illegible]" translated="Completion Date: 10/??/2025 [OCR Confidence Low]" location="Page 1, Bottom" defaultOpen={true}
             />
             <DetailedFindingRow status="notfound" criterion="Must include instructor/trainer signature." />
           </div>
         </div>


         <div className="bg-[#f5f5f5] rounded shadow border border-[#F5A623]/50 p-4 flex-shrink-0">
           <h3 className="text-xs font-bold text-[#333333] mb-2">NC Action Required</h3>
           <textarea className="w-full border border-gray-300 rounded p-2 text-xs focus:outline-none focus:border-[#F5A623] mb-3 h-16" defaultValue="The completion date is illegible due to a smudge. Missing trainer signature. Sent back to supplier for re-upload."></textarea>
          
           {/* ACTION BAR WITH PROTOTYPE NEXT BUTTON */}
           <div className="flex gap-2 items-center">
             <button onClick={() => { onClose(); navigateTo('dashboard'); }} className="flex-1 bg-[#333333] hover:bg-black text-white py-2 rounded text-sm font-bold flex justify-center items-center gap-2 transition-colors">
               Update Status to "Sent to supplier to complete"
             </button>
             <div className="w-px h-8 bg-gray-300 mx-2"></div>
             <button
               onClick={() => navigateTo('review-ev2039-side')}
               className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 py-2 px-4 rounded text-sm font-bold transition-colors flex items-center gap-1 whitespace-nowrap"
             >
               Next Demo <ArrowRight size={14}/>
             </button>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
}


// --- MODAL: SCREEN 3B ---
function Screen3BSideBySide({ navigateTo }) {
 return (
   <div className="flex flex-col h-[calc(90vh-50px)] min-h-[600px]">
     <div className="flex items-center justify-between mb-4">
       <div>
         <h1 className="text-xl font-bold text-[#333333] flex items-center gap-3">
           <ListOrdered className="text-[#8DC63F]" /> Targeted Extraction View
         </h1>
         <p className="text-sm text-gray-500 mt-1">Reviewing mapping between native document and AI criteria matching.</p>
       </div>
       <button
         onClick={() => navigateTo('review-ev2039')}
         className="bg-white border border-[#821674] text-[#821674] px-4 py-2 rounded text-sm font-bold flex items-center gap-2 shadow-sm hover:bg-[#821674] hover:text-white transition-colors"
       >
         Back to Standard Review
       </button>
     </div>


     <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4 flex items-center justify-between shadow-sm">
       <div className="flex items-center gap-3">
         <ScanText size={20} className="text-blue-600"/>
         <p className="text-xs text-blue-900">
           <span className="font-bold">Translation was performed only on numbered highlighted sections.</span> Full document translation was not conducted.
         </p>
       </div>
       <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded">Language: Urdu</span>
     </div>


     <div className="flex gap-6 flex-grow overflow-hidden">
      
       {/* LEFT: Native Doc with Numbered Badges */}
       <div className="w-1/2 bg-gray-200 rounded shadow border border-gray-300 overflow-y-auto custom-scrollbar p-6 flex justify-center">
          <div className="bg-white border border-gray-300 shadow w-full max-w-lg min-h-full p-8 relative font-sans" dir="rtl">
             
              <div className="border-b-2 border-gray-300 pb-4 mb-6">
                 <h1 className="text-2xl font-bold text-gray-800">ملازم کی حفاظتی تربیت کا ریکارڈ</h1>
              </div>
             
              {/* Zone 1 */}
              <div className="relative mb-6">
                <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#8DC63F] text-white rounded-full flex items-center justify-center font-bold text-xs z-20 shadow-md">1</div>
                <div className="absolute -inset-2 bg-[#8DC63F]/20 border border-[#8DC63F] rounded z-0"></div>
                <div className="relative z-10 text-gray-800 text-sm">
                  <p><strong>ملازم کا نام:</strong> علی خان</p>
                </div>
              </div>
             
              {/* Zone 2 */}
              <div className="relative mb-6 mt-10">
                <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#8DC63F] text-white rounded-full flex items-center justify-center font-bold text-xs z-20 shadow-md">2</div>
                <div className="absolute -inset-2 bg-[#8DC63F]/20 border border-[#8DC63F] rounded z-0"></div>
                <div className="relative z-10 text-gray-800 text-sm">
                  <p className="font-bold mb-1">تربیتی ماڈیولز:</p>
                  <ul className="list-disc pr-5 space-y-1">
                    <li>M1: بھاری وزن اٹھانے کے پروٹوکول</li>
                  </ul>
                </div>
              </div>


              {/* Zone 3 */}
              <div className="relative mb-12 mt-12">
                <div className="absolute -top-3 -right-3 w-5 h-5 bg-[#F5A623] text-white rounded-full flex items-center justify-center font-bold text-xs z-20 shadow-md">3</div>
                <div className="absolute -inset-2 bg-[#F5A623]/20 border border-[#F5A623] rounded z-0"></div>
                <div className="relative z-10 flex items-center gap-4 text-sm">
                  <div className="text-gray-800">
                    <p><strong>تاریخ تکمیل:</strong> <span className="opacity-40 blur-[1px]">10/??/2025</span></p>
                  </div>
                </div>
              </div>
           </div>
       </div>


       {/* RIGHT: Extraction Cards */}
       <div className="w-1/2 bg-[#f5f5f5] rounded shadow border border-gray-300 overflow-y-auto custom-scrollbar p-5 flex flex-col">
         
          <div className="space-y-4 flex-grow">
            <ExtractionCard
              num="1" criterion="Document must clearly identify the employee name." status="pass"
              original="ملازم کا نام: علی خان" translated="Employee Name: Ali Khan"
            />
           
            <ExtractionCard
              num="2" criterion="Must list specific safety modules covered." status="pass"
              original="تربیتی ماڈیولز: M1: بھاری وزن اٹھانے کے پروٹوکول" translated="Training Modules: M1: Heavy lifting protocols"
            />


            <ExtractionCard
              num="3" criterion="Must clearly state the completion date." status="warning"
              original="تاریخ تکمیل: 10/??/2025 [Illegible/Smudged]" translated="Completion Date: 10/??/2025 [OCR Confidence Low]"
              note="Manual verification required. Unable to confirm if within last 6 months."
            />
          </div>


          {/* ACTION BAR WITH PROTOTYPE NEXT BUTTON */}
          <div className="mt-4 pt-4 border-t border-gray-300 flex justify-between items-center">
             <button onClick={() => navigateTo('review-ev2039')} className="text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors">
               ← Back
             </button>
             <button
               onClick={() => navigateTo('summary-ev2041')}
               className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 py-2 px-4 rounded text-sm font-bold transition-colors flex items-center gap-1"
             >
               Next Demo: Audit Trail <ArrowRight size={14}/>
             </button>
          </div>
         
       </div>


     </div>
   </div>
 );
}


// --- SCREEN 4 (FULL PAGE) ---
function Screen4AuditTrail({ navigateTo }) {
 return (
   <div className="max-w-4xl mx-auto animate-in fade-in mt-10">
     <div className="flex justify-between items-end mb-6 border-b border-gray-300 pb-4">
       <div>
         <h1 className="text-2xl font-bold text-[#333333]">Review Complete - Job BSC234500125</h1>
       </div>
       <button onClick={() => navigateTo('dashboard')} className="bg-[#821674] text-white px-4 py-2 rounded font-bold text-sm">Return to Job Queue</button>
     </div>
     <div className="bg-white rounded shadow border border-gray-300 p-8">
       <h3 className="font-bold text-lg mb-6 border-b pb-2">Audit Trail</h3>
       <p className="text-gray-600">The NC has been successfully closed and recorded in the system.</p>
     </div>
   </div>
 );
}


// --- UTILS ---


function AIProcessingLog({ lang, pages, loaded, extracted, translated, time }) {
 const [open, setOpen] = useState(false);
 return (
   <div className="mt-4 border border-gray-200 rounded text-xs bg-[#fdfdfd]">
     <button onClick={() => setOpen(!open)} className="w-full px-3 py-2 flex justify-between items-center hover:bg-gray-100 transition-colors font-bold text-gray-700">
       AI Processing Log (Transparency) {open ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
     </button>
     {open && (
       <div className="p-3 grid grid-cols-2 gap-y-2 gap-x-6 border-t border-gray-200 text-gray-600">
         <div className="flex justify-between border-b border-gray-100 pb-1"><span>Language:</span> <span className="font-bold text-[#333333]">{lang}</span></div>
         <div className="flex justify-between border-b border-gray-100 pb-1"><span>Pages Scanned:</span> <span className="font-bold text-[#333333]">{pages}</span></div>
         <div className="flex justify-between border-b border-gray-100 pb-1"><span>Criteria Loaded:</span> <span className="font-bold text-[#333333]">{loaded}</span></div>
         <div className="flex justify-between border-b border-gray-100 pb-1"><span>Processing Time:</span> <span className="font-bold text-[#821674]">{time}</span></div>
       </div>
     )}
   </div>
 );
}


function DetailedFindingRow({ status, criterion, origLang, original, translated, location, defaultOpen = false }) {
 const [open, setOpen] = useState(defaultOpen);
 const isPass = status === 'pass';
 const isWarning = status === 'warning';
 const isFail = status === 'fail';
 const isNotFound = status === 'notfound';


 return (
   <div className={`rounded border overflow-hidden ${isPass ? 'border-green-300' : isWarning ? 'border-amber-300' : isFail ? 'border-red-300' : 'border-gray-300'}`}>
     <div className={`p-3 flex items-start gap-2 cursor-pointer ${isPass ? 'bg-green-50' : isWarning ? 'bg-amber-50' : 'bg-gray-50'}`} onClick={() => !isNotFound && setOpen(!open)}>
       <div className="mt-0.5">
         {isPass && <CheckCircle size={16} className="text-[#8DC63F]" />}
         {(isWarning || isNotFound) && <AlertTriangle size={16} className="text-[#F5A623]" />}
       </div>
       <div className="flex-grow">
         <h4 className="text-xs font-bold text-[#333333]">{criterion}</h4>
         {isNotFound && <p className="text-[10px] text-amber-800 font-bold mt-1">⚠️ No relevant content found — Manual Review Required</p>}
       </div>
     </div>
     {open && !isNotFound && (
       <div className="p-3 pt-2 border-t border-gray-200 bg-white">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
           <div className="bg-gray-100 border border-gray-300 rounded p-2 relative mt-2">
              <span className="absolute -top-2.5 left-2 bg-gray-200 border border-gray-400 text-gray-700 text-[8px] font-bold px-1 rounded">Original ({origLang})</span>
              <p className="text-xs text-gray-800 mt-1">{original}</p>
           </div>
           <div className="bg-blue-50 border border-blue-200 rounded p-2 relative mt-2">
              <span className="absolute -top-2.5 left-2 bg-blue-100 border border-blue-300 text-blue-800 text-[8px] font-bold px-1 rounded">Translated (English)</span>
              <p className="text-xs text-gray-800 font-medium mt-1">{translated}</p>
           </div>
         </div>
       </div>
     )}
   </div>
 );
}


function ExtractionCard({ num, criterion, original, translated, status, note }) {
 const color = status === 'pass' ? 'bg-[#8DC63F]' : status === 'warning' ? 'bg-[#F5A623]' : status === 'fail' ? 'bg-[#D0021B]' : 'bg-gray-400';
 const border = status === 'pass' ? 'border-[#8DC63F]/30' : status === 'warning' ? 'border-[#F5A623]/30' : 'border-[#D0021B]/30';
  return (
   <div className={`bg-white rounded shadow-sm border ${border} overflow-hidden flex`}>
     <div className={`${color} w-8 flex flex-col items-center py-3 text-white font-black text-sm`}>{num}</div>
     <div className="p-3 flex-grow">
       <h3 className="font-bold text-xs text-[#333333] mb-2">{criterion}</h3>
       <div className="space-y-2">
         <div>
           <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Target Extraction (Urdu)</div>
           <div className="text-xs text-gray-700 bg-gray-100 p-1.5 rounded" dir="rtl">{original}</div>
         </div>
         <div>
           <div className="text-[9px] font-bold text-blue-500 uppercase tracking-wider mb-0.5">Translation (English)</div>
           <div className="text-xs text-gray-900 bg-blue-50 border border-blue-100 p-1.5 rounded">{translated}</div>
         </div>
       </div>
       {note && <div className="mt-2 text-[10px] bg-amber-50 text-amber-800 p-1.5 rounded border border-amber-200"><strong>Note:</strong> {note}</div>}
     </div>
   </div>
 );
}
