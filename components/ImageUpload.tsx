import React, { useCallback } from 'react';
import { Upload, Camera, ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect }) => {
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative group cursor-pointer">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <label 
          htmlFor="file-upload"
          className="relative block w-full aspect-[4/3] bg-white rounded-2xl border-2 border-dashed border-purple-200 hover:border-purple-500 transition-all duration-300 flex flex-col items-center justify-center p-8 text-center"
        >
          <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-10 h-10 text-purple-600" />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-2">上传您的照片</h3>
          <p className="text-gray-500 mb-6 max-w-xs mx-auto">
            建议上传光线充足、五官清晰的正面照或半身照
          </p>

          <div className="flex gap-4 justify-center">
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> 选择图片
            </span>
            <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium flex items-center gap-2">
              <Camera className="w-4 h-4" /> 拍照
            </span>
          </div>

          <input 
            id="file-upload" 
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange}
          />
        </label>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm text-gray-500">
        <div className="bg-white/50 p-4 rounded-xl border border-gray-100">
          <span className="block text-2xl mb-1">🔒</span>
          隐私保护<br/>照片不保存
        </div>
        <div className="bg-white/50 p-4 rounded-xl border border-gray-100">
          <span className="block text-2xl mb-1">⚡</span>
          极速分析<br/>30秒出报告
        </div>
        <div className="bg-white/50 p-4 rounded-xl border border-gray-100">
          <span className="block text-2xl mb-1">💎</span>
          专业建议<br/>美妆穿搭指导
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
