import React, { useState } from 'react';
import { Sparkles, RefreshCw, ChevronLeft, Share2 } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import LoadingOverlay from './components/LoadingOverlay';
import MarkdownRenderer from './components/MarkdownRenderer';
import { analyzeImage } from './services/geminiService';
import { AppStatus, ImageFile } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [report, setReport] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (file: File) => {
    // Create preview and base64
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setImageFile({
        file,
        previewUrl: URL.createObjectURL(file),
        base64
      });
      
      setStatus(AppStatus.ANALYZING);
      setError(null);
      
      try {
        const result = await analyzeImage(base64);
        setReport(result);
        setStatus(AppStatus.COMPLETE);
      } catch (err) {
        setStatus(AppStatus.ERROR);
        setError("分析过程中出现错误，请稍后重试或更换图片。");
        console.error(err);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetApp = () => {
    setStatus(AppStatus.IDLE);
    setImageFile(null);
    setReport('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 font-sans selection:bg-purple-200">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-200 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute top-[10%] -right-[10%] w-[40%] h-[40%] bg-pink-200 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute bottom-[0%] left-[20%] w-[30%] h-[30%] bg-blue-100 rounded-full blur-[80px] opacity-30"></div>
      </div>

      {status === AppStatus.ANALYZING && <LoadingOverlay />}

      <div className="relative max-w-4xl mx-auto px-4 py-8 md:py-12 flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetApp}>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">形象AI助手</h1>
              <p className="text-xs text-gray-500">Professional Image Consultant</p>
            </div>
          </div>
          {status === AppStatus.COMPLETE && (
            <button 
              onClick={resetApp}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 hover:border-purple-200"
            >
              <RefreshCw className="w-4 h-4" />
              重新分析
            </button>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          
          {status === AppStatus.IDLE && (
            <div className="flex-1 flex flex-col items-center justify-center animate-fade-in-up">
              <div className="text-center mb-10 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                  发现更美的自己<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                    AI 深度形象定制
                  </span>
                </h2>
                <p className="text-lg text-gray-600">
                  基于 Google Gemini 视觉模型，为您提供专业的面部骨相分析、
                  发型妆容设计、穿搭风格定位及健身塑形建议。
                </p>
              </div>
              <ImageUpload onImageSelect={handleImageSelect} />
            </div>
          )}

          {status === AppStatus.ERROR && (
            <div className="flex flex-col items-center justify-center flex-1 text-center p-8 bg-white rounded-3xl shadow-xl border border-red-100">
               <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4 text-2xl">⚠️</div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">分析失败</h3>
               <p className="text-gray-600 mb-6">{error || "未知错误"}</p>
               <button 
                 onClick={resetApp}
                 className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
               >
                 重试
               </button>
            </div>
          )}

          {status === AppStatus.COMPLETE && imageFile && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
              {/* Sidebar: Image Preview */}
              <div className="lg:col-span-4 lg:sticky lg:top-8 h-fit space-y-6">
                <div className="bg-white p-3 rounded-2xl shadow-lg border border-purple-50">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                    <img 
                      src={imageFile.previewUrl} 
                      alt="User uploaded" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                       <p className="text-white font-medium text-sm">已分析图片</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                  <h4 className="font-bold text-purple-900 mb-2">AI 寄语</h4>
                  <p className="text-sm text-purple-700 leading-relaxed">
                    这份报告基于您的面部特征和个人气质生成。美是多元的，这些建议旨在帮助您发掘潜力，展现最自信的自己。
                  </p>
                </div>
              </div>

              {/* Main Report Area */}
              <div className="lg:col-span-8">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                  {/* Report Header */}
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
                     <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                       <Sparkles className="w-6 h-6" /> 分析报告完成
                     </h2>
                     <p className="opacity-90">为您定制的专属形象提升方案</p>
                  </div>

                  {/* Markdown Content */}
                  <div className="p-8 md:p-12">
                     <MarkdownRenderer content={report} />
                  </div>
                  
                  {/* Footer Action */}
                  <div className="p-8 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
                    <button onClick={resetApp} className="text-gray-500 hover:text-gray-900 flex items-center gap-1 font-medium">
                      <ChevronLeft className="w-4 h-4" /> 返回首页
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all shadow-md hover:shadow-lg">
                      <Share2 className="w-4 h-4" /> 分享报告
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
        
        {/* Footer */}
        <footer className="mt-12 text-center text-gray-400 text-sm py-4">
          <p>© 2024 形象AI助手 • Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
