import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  if (!content) return null;

  // Split by lines to process block elements
  const lines = content.split('\n');
  
  return (
    <div className="space-y-4 text-gray-800 leading-relaxed font-sans">
      {lines.map((line, index) => {
        // Horizontal Rule
        if (line.match(/^={5,}$/)) {
            return <hr key={index} className="border-t-2 border-purple-200 my-6" />;
        }
        
        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-bold text-purple-800 mt-6 mb-3">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4 border-l-4 border-purple-500 pl-3">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-3xl font-extrabold text-center text-purple-900 mb-6">{line.replace('# ', '')}</h1>;
        }

        // Section Titles with Brackets (Specific to the prompt format e.g., 【...】)
        if (line.trim().startsWith('【') && line.trim().endsWith('】')) {
             return <h3 key={index} className="text-lg font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 inline-block px-4 py-1 rounded-full shadow-sm mt-6 mb-3">{line.trim()}</h3>;
        }

        // List Items
        if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
          const text = line.replace(/^[-•]\s+/, '');
          return (
            <div key={index} className="flex items-start ml-4 mb-2">
              <span className="text-purple-500 mr-2 mt-1.5">•</span>
              <p className="flex-1">{parseBold(text)}</p>
            </div>
          );
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }

        // Default Paragraph
        return <p key={index} className="mb-2 text-gray-700">{parseBold(line)}</p>;
      })}
    </div>
  );
};

// Helper to handle **bold** text
const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

export default MarkdownRenderer;
