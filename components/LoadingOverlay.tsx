import React, { useEffect, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

const MESSAGES = [
  "正在识别面部特征...",
  "正在分析五官比例...",
  "正在匹配明星数据库...",
  "正在构建发型建议...",
  "正在生成妆容教程...",
  "正在定制穿搭方案...",
  "正在规划健身建议...",
  "生成最终报告中..."
];

const LoadingOverlay: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/90 backdrop-blur-md transition-all duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-xl opacity-50 animate-pulse"></div>
        <div className="relative bg-white p-6 rounded-full shadow-xl border border-purple-100">
             <Sparkles className="w-12 h-12 text-purple-500 animate-spin-slow" />
        </div>
      </div>
      
      <h3 className="mt-8 text-2xl font-bold text-gray-800">AI 形象顾问正在思考</h3>
      <p className="mt-2 text-purple-600 font-medium flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        {MESSAGES[msgIndex]}
      </p>
      <div className="mt-8 w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 animate-progress origin-left"></div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
