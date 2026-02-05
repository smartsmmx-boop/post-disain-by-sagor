
import React from 'react';
import { PostData } from '../types';

interface PostFormProps {
  data: PostData;
  setData: (data: PostData) => void;
  onGenerate: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ data, setData, onGenerate }) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, profilePic: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md space-y-6">
      <div className="flex flex-col items-center">
        <label className="relative cursor-pointer group">
          <div className="w-24 h-24 rounded-full border-4 border-purple-100 overflow-hidden bg-gray-100 flex items-center justify-center transition-all group-hover:border-purple-300">
            {data.profilePic ? (
              <img 
                key={data.profilePic}
                src={data.profilePic} 
                alt="Profile" 
                className="w-full h-full object-cover animate-zoom-in" 
              />
            ) : (
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            )}
          </div>
          <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
          <div className="absolute bottom-0 right-0 bg-purple-600 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </label>
        <span className="mt-2 text-sm text-gray-500 font-medium">Upload Profile Picture</span>
      </div>

      <div className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Enter Profile Name"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            value={data.profileName}
            onChange={(e) => setData({ ...data, profileName: e.target.value })}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Enter Username"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            value={data.username}
            onChange={(e) => setData({ ...data, username: e.target.value })}
          />
        </div>
        <div>
          <textarea
            placeholder="Write Bangla Caption Here"
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
            value={data.caption}
            onChange={(e) => setData({ ...data, caption: e.target.value })}
          />
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-gray-400 ml-2 mb-1 block">Likes</label>
            <input
              type="text"
              placeholder="Likes"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              value={data.likes}
              onChange={(e) => setData({ ...data, likes: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 ml-2 mb-1 block">Comments</label>
            <input
              type="text"
              placeholder="Comments"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              value={data.comments}
              onChange={(e) => setData({ ...data, comments: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 ml-2 mb-1 block">Shares</label>
            <input
              type="text"
              placeholder="Shares"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              value={data.shares}
              onChange={(e) => setData({ ...data, shares: e.target.value })}
            />
          </div>
        </div>
      </div>

      <button
        onClick={onGenerate}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all active:scale-95"
      >
        Generate Preview
      </button>
    </div>
  );
};

export default PostForm;
