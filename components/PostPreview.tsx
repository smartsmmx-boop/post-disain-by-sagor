
import React, { forwardRef, useState } from 'react';
import { PostData } from '../types';

interface PostPreviewProps {
  data: PostData;
}

const PostPreview = forwardRef<HTMLDivElement, PostPreviewProps>(({ data }, ref) => {
  const [copied, setCopied] = useState(false);
  const defaultProfile = "https://picsum.photos/seed/sagor/200/200";

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  return (
    <div ref={ref} className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
      {/* Header */}
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full overflow-hidden mr-3 bg-gray-200">
          <img 
            src={data.profilePic || defaultProfile} 
            alt="User" 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 leading-tight">
            {data.profileName || "Sagor Developer"}
          </h3>
          <p className="text-gray-500 text-sm">
            @{data.username || "sagordev"}
          </p>
        </div>
        <div className="ml-auto">
           <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
           </svg>
        </div>
      </div>

      {/* Content */}
      <div className="mb-6">
        <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap font-['Noto_Sans_Bengali']">
          {data.caption || "এখানে আপনার বাংলা ক্যাপশন লিখুন..."}
        </p>
      </div>

      {/* Interactions */}
      <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-gray-500">
        <div className="flex items-center space-x-1 cursor-pointer hover:text-red-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-xs font-semibold">{data.likes || '0'} Likes</span>
        </div>
        <div className="flex items-center space-x-1 cursor-pointer hover:text-blue-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-xs font-semibold">{data.comments || '0'} Comments</span>
        </div>
        <div 
          onClick={handleShare}
          className={`flex items-center space-x-1 cursor-pointer transition-all duration-300 ${copied ? 'text-green-600 scale-105' : 'hover:text-green-500'}`}
        >
          {copied ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          )}
          <span className="text-xs font-semibold">
            {copied ? 'Copied!' : `${data.shares || '0'} Shares`}
          </span>
        </div>
      </div>
    </div>
  );
});

PostPreview.displayName = 'PostPreview';

export default PostPreview;
