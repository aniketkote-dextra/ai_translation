import React, { useState, useEffect } from 'react';
import {
  Eye, Play, Upload, FileText, CheckCircle, AlertTriangle, XCircle,
  Languages, ChevronRight, FileCheck, Crosshair, ArrowRight, X,
  ListOrdered, ScanText, ExternalLink
} from 'lucide-react';

const getReviewData = () => {
  try {
    const data = localStorage.getItem('optimus_review_data');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const clearReviewData = () => {
  localStorage.removeItem('optimus_review_data');
};

function App() {
  const [currentView, setCurrentView] = useState('menu');
  const [reviewData, setReviewData] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  useEffect(() => {
    const data = getReviewData();
    if (data) {
      setReviewData(data);
      if (data.screen === 'review-ev2041' || data.screen === 'review-ev2039' || data.screen === 'review-ev2039-side') {
        setCurrentView('analyze');
      }
    }
  }, []);

  const handlePreview = () => {
    setCurrentView('preview');
  };

  const handleAnalyze = () => {
    if (reviewData) {
      setCurrentView('analyze');
    } else {
      setCurrentView('analyze');
    }
  };

  const handleBack = () => {
    setCurrentView('menu');
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(files);
  };

  if (currentView === 'menu') {
    return (
      <div className="min-h-screen bg-white font-sans" style={{ width: '450px', minHeight: '500px' }}>
        <div className="bg-[#821674] text-white p-4">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1.5">
              <div className="w-3 h-6 bg-[#63226a] transform skew-x-12 rounded-sm"></div>
              <div className="w-3 h-6 bg-[#4ba3d1] transform skew-x-12 rounded-sm -translate-y-1"></div>
              <div className="w-3 h-6 bg-[#8DC63F] transform skew-x-12 rounded-sm -translate-y-2"></div>
            </div>
            <div className="flex flex-col">
              <div className="font-bold text-xl leading-none tracking-widest">OPTIMUS</div>
              <div className="text-[8px] font-bold text-white/70 tracking-[0.2em] leading-none mt-0.5">BY VERISIO</div>
            </div>
          </div>
          <p className="text-[10px] text-white/70 mt-2">AI Evidence Review Extension</p>
        </div>

        <div className="p-4 space-y-4">
          <h2 className="text-lg font-bold text-[#333333]">Choose Action</h2>
          
          <div 
            onClick={handlePreview}
            className="bg-white rounded-lg shadow border-2 border-gray-200 p-4 cursor-pointer hover:border-[#0055A5] hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Eye size={28} className="text-blue-600" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-base text-[#333333]">Preview Uploaded Files</h3>
                <p className="text-xs text-gray-500 mt-1">
                  View original documents before AI analysis
                </p>
              </div>
              <ChevronRight size={20} className="text-gray-400 mt-2" />
            </div>
          </div>

          <div 
            onClick={handleAnalyze}
            className="bg-white rounded-lg shadow border-2 border-gray-200 p-4 cursor-pointer hover:border-[#821674] hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-[#821674]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Play size={28} className="text-[#821674]" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-base text-[#333333]">Analyze & Review with AI</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Run AI evidence review and get recommendations
                </p>
                {reviewData && (
                  <div className="mt-2 bg-green-50 text-green-700 text-[10px] px-2 py-1 rounded inline-block">
                    Job loaded: {reviewData.data?.id || 'Unknown'}
                  </div>
                )}
              </div>
              <ChevronRight size={20} className="text-gray-400 mt-2" />
            </div>
          </div>

          {!reviewData && (
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
              <p className="text-xs text-yellow-800">
                <strong>Tip:</strong> Click "Open in Extension" on the web app to load a job for review.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentView === 'preview') {
    return (
      <div className="min-h-screen bg-white font-sans" style={{ width: '450px', minHeight: '500px' }}>
        <div className="bg-[#821674] text-white p-3 flex items-center justify-between">
          <button onClick={handleBack} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
            ← Back
          </button>
          <span className="font-bold">File Preview</span>
          <div></div>
        </div>

        <div className="p-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload size={48} className="mx-auto text-gray-400 mb-3" />
            <p className="text-sm text-gray-600 font-medium mb-2">Drop files here</p>
            <p className="text-xs text-gray-400 mb-4">or click to browse</p>
            <input 
              type="file" 
              multiple 
              accept=".pdf,.jpg,.jpeg,.png,.docx"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label 
              htmlFor="file-upload"
              className="bg-[#821674] text-white px-4 py-2 rounded text-sm font-bold cursor-pointer hover:bg-[#68125d]"
            >
              Browse Files
            </label>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-bold text-[#333333] mb-2">Uploaded Files:</h3>
              <div className="space-y-2">
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                    <FileText size={16} className="text-gray-500" />
                    <span className="text-xs text-gray-700 truncate flex-grow">{file.name}</span>
                    <span className="text-[10px] text-gray-400">{(file.size / 1024).toFixed(1)} KB</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentView === 'analyze') {
    if (reviewData && reviewData.screen === 'review-ev2041') {
      return <ReviewDetailMandarin data={reviewData} onBack={handleBack} clearData={clearReviewData} />;
    }
    if (reviewData && reviewData.screen === 'review-ev2039') {
      return <ReviewDetailUrdu data={reviewData} onBack={handleBack} clearData={clearReviewData} />;
    }
    if (reviewData && reviewData.screen === 'review-ev2039-side') {
      return <SideBySideView data={reviewData} onBack={handleBack} clearData={clearReviewData} />;
    }
    
    return (
      <div className="min-h-screen bg-white font-sans" style={{ width: '450px', minHeight: '500px' }}>
        <div className="bg-[#821674] text-white p-3 flex items-center justify-between">
          <button onClick={handleBack} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
            ← Back
          </button>
          <span className="font-bold">AI Analysis</span>
          <div></div>
        </div>

        <div className="p-4 text-center">
          <div className="w-20 h-20 bg-[#821674]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <ScanText size={40} className="text-[#821674]" />
          </div>
          <h3 className="text-lg font-bold text-[#333333] mb-2">Ready for AI Analysis</h3>
          <p className="text-sm text-gray-500 mb-4">
            Load a job from the web app to start the review process.
          </p>
          <button 
            onClick={handleBack}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded text-sm font-bold"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return null;
}

function ReviewDetailMandarin({ data, onBack, clearData }) {
  return (
    <div className="bg-white font-sans" style={{ width: '700px', minHeight: '600px' }}>
      <div className="bg-[#821674] text-white p-3 flex items-center justify-between">
        <button onClick={() => { onBack(); clearData(); }} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
          ← Back to Menu
        </button>
        <span className="font-bold">AI Evidence Review</span>
        <div></div>
      </div>

      <div className="flex">
        <div className="w-[45%] bg-gray-100 p-3 border-r">
          <div className="bg-white rounded shadow p-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <FileCheck size={14} className="text-[#821674]"/> 消防安全证书_2025.pdf
            </h3>
            <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold mt-2">
              <Languages size={10}/> Mandarin
            </span>
            
            <div className="mt-4 bg-gray-50 p-3 rounded text-xs">
              <div className="border-b pb-2 mb-2">
                <p className="font-bold">消防安全证书</p>
                <p className="text-gray-500">官方检查文件</p>
              </div>
              <div className="space-y-1 text-gray-700">
                <p><strong>企业名称:</strong> Nexus Holdings</p>
                <p><strong>检查日期:</strong> 2025年10月12日</p>
                <p><strong>检查员:</strong> 张伟</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[55%] p-3 overflow-y-auto" style={{ maxHeight: '550px' }}>
          <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-3">
            <p className="text-[10px] text-blue-900">
              <strong>🌐 Document Language:</strong> Mandarin (Simplified)
            </p>
          </div>

          <div className="bg-white rounded shadow border p-3 mb-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-gray-400 uppercase">Compliance Issue</p>
                <h3 className="font-bold text-sm">Fire Safety Inspection</h3>
                <p className="text-xs text-gray-500">Annual Certificate Required</p>
              </div>
              <div className="bg-[#8DC63F] text-white px-3 py-1.5 rounded flex items-center gap-2">
                <CheckCircle size={16}/>
                <div>
                  <div className="text-sm font-black">PASS</div>
                  <div className="text-[8px] opacity-90">94% Conf</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-[#333333] flex items-center gap-1">
              <Crosshair size={12} className="text-[#821674]"/> Criteria Matching
            </p>
            
            <div className="border border-green-300 rounded overflow-hidden">
              <div className="p-2 bg-green-50 flex items-center gap-2">
                <CheckCircle size={14} className="text-[#8DC63F]"/>
                <span className="text-xs font-bold">Certificate dated within last 12 months</span>
              </div>
              <div className="p-2 text-[10px]">
                <div className="bg-gray-100 p-1.5 rounded mb-1">检查日期: 2025年10月12日</div>
                <div className="bg-blue-50 p-1.5 rounded">Inspection Date: October 12, 2025</div>
              </div>
            </div>

            <div className="border border-green-300 rounded overflow-hidden">
              <div className="p-2 bg-green-50 flex items-center gap-2">
                <CheckCircle size={14} className="text-[#8DC63F]"/>
                <span className="text-xs font-bold">Authorized inspector signature</span>
              </div>
              <div className="p-2 text-[10px]">
                <div className="bg-gray-100 p-1.5 rounded mb-1">检查员签名: 张伟</div>
                <div className="bg-blue-50 p-1.5 rounded">Inspector: Zhang Wei</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewDetailUrdu({ data, onBack, clearData }) {
  return (
    <div className="bg-white font-sans" style={{ width: '700px', minHeight: '600px' }}>
      <div className="bg-[#821674] text-white p-3 flex items-center justify-between">
        <button onClick={() => { onBack(); clearData(); }} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
          ← Back to Menu
        </button>
        <span className="font-bold">AI Evidence Review</span>
        <button 
          onClick={() => onBack()}
          className="bg-white text-[#821674] px-2 py-0.5 rounded text-[10px] font-bold"
        >
          <ListOrdered size={12}/> Side-by-Side
        </button>
      </div>

      <div className="flex">
        <div className="w-[45%] bg-gray-100 p-3 border-r">
          <div className="bg-white rounded shadow p-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <FileText size={14} className="text-gray-500"/> Training_Record.pdf
            </h3>
            <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold mt-2">
              <Languages size={10}/> Urdu
            </span>
            
            <div className="mt-4 bg-gray-50 p-3 rounded text-xs" dir="rtl">
              <p className="font-bold">ملازم کی حفاظتی تربیت کا ریکارڈ</p>
              <div className="mt-2 space-y-1">
                <p><strong>ملازم کا نام:</strong> علی خان ✓</p>
                <p><strong>تاریخ تکمیل:</strong> <span className="bg-yellow-100">10/??/2025 ⚠️</span></p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[55%] p-3 overflow-y-auto" style={{ maxHeight: '550px' }}>
          <div className="bg-white rounded shadow border p-3 mb-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-gray-400 uppercase">Compliance Issue</p>
                <h3 className="font-bold text-sm">Employee Training Records</h3>
                <p className="text-xs text-gray-500">Safety Training Completion Log</p>
              </div>
              <div className="bg-[#F5A623] text-white px-3 py-1.5 rounded flex items-center gap-2">
                <AlertTriangle size={16}/>
                <div>
                  <div className="text-sm font-black">UNCLEAR</div>
                  <div className="text-[8px] opacity-90">45% Conf</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="border border-green-300 rounded overflow-hidden">
              <div className="p-2 bg-green-50 flex items-center gap-2">
                <CheckCircle size={14} className="text-[#8DC63F]"/>
                <span className="text-xs font-bold">Employee name identified</span>
              </div>
            </div>

            <div className="border border-amber-300 rounded overflow-hidden">
              <div className="p-2 bg-amber-50 flex items-center gap-2">
                <AlertTriangle size={14} className="text-[#F5A623]"/>
                <span className="text-xs font-bold">Completion date unclear</span>
              </div>
              <div className="p-2 text-[10px]">
                <div className="bg-gray-100 p-1.5 rounded mb-1">تاریخ تکمیل: 10/??/2025 [Illegible]</div>
                <div className="bg-blue-50 p-1.5 rounded">Completion Date: 10/??/2025 [OCR Confidence Low]</div>
              </div>
            </div>

            <div className="border border-gray-300 rounded overflow-hidden">
              <div className="p-2 bg-gray-50 flex items-center gap-2">
                <AlertTriangle size={14} className="text-[#F5A623]"/>
                <span className="text-xs font-bold text-gray-600">Instructor signature not found</span>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-2">
            <p className="text-[10px] text-yellow-800">
              <strong>Action Required:</strong> Date illegible, missing signature. Send back to supplier.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SideBySideView({ data, onBack, clearData }) {
  return (
    <div className="bg-white font-sans" style={{ width: '800px', minHeight: '600px' }}>
      <div className="bg-[#821674] text-white p-3 flex items-center justify-between">
        <button onClick={onBack} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
          ← Back
        </button>
        <span className="font-bold">Targeted Extraction View</span>
        <div></div>
      </div>

      <div className="p-3">
        <div className="bg-blue-50 border border-blue-200 rounded p-2 mb-3 flex items-center justify-between">
          <p className="text-[10px] text-blue-900">
            <strong>Translation was performed only on numbered highlighted sections.</strong>
          </p>
          <span className="text-[10px] font-bold bg-blue-100 px-2 py-0.5 rounded">Language: Urdu</span>
        </div>

        <div className="flex gap-3">
          <div className="w-1/2 bg-gray-100 rounded p-3">
            <h4 className="text-xs font-bold mb-2">Original Document</h4>
            <div className="bg-white rounded p-3" dir="rtl">
              <p className="font-bold mb-3">ملازم کی حفاظتی تربیت کا ریکارڈ</p>
              
              <div className="relative mb-3 p-2 bg-green-50/50 rounded">
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <p className="text-sm">ملازم کا نام: علی خان</p>
              </div>
              
              <div className="relative mb-3 p-2 bg-green-50/50 rounded">
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <p className="text-sm">M1: بھاری وزن اٹھانے کے پروٹوکول</p>
              </div>
              
              <div className="relative p-2 bg-yellow-50/50 rounded">
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                <p className="text-sm opacity-50">تاریخ تکمیل: 10/??/2025</p>
              </div>
            </div>
          </div>

          <div className="w-1/2 bg-gray-50 rounded p-3">
            <h4 className="text-xs font-bold mb-2">AI Extractions</h4>
            <div className="space-y-2">
              <div className="bg-white rounded p-2 border-l-4 border-green-500">
                <p className="text-[10px] font-bold">1. Employee name</p>
                <p className="text-[10px] text-gray-600">ملازم کا نام: علی خان</p>
                <p className="text-[10px] text-blue-600 bg-blue-50 p-1 rounded mt-1">Ali Khan</p>
              </div>
              
              <div className="bg-white rounded p-2 border-l-4 border-green-500">
                <p className="text-[10px] font-bold">2. Training modules</p>
                <p className="text-[10px] text-gray-600">M1: Heavy lifting protocols</p>
                <p className="text-[10px] text-blue-600 bg-blue-50 p-1 rounded mt-1">M1: Heavy lifting protocols</p>
              </div>
              
              <div className="bg-white rounded p-2 border-l-4 border-yellow-500">
                <p className="text-[10px] font-bold">3. Completion date</p>
                <p className="text-[10px] text-gray-600">10/??/2025 [Illegible]</p>
                <p className="text-[10px] text-yellow-600 bg-yellow-50 p-1 rounded mt-1">Manual verification required</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
