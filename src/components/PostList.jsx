import React, { useState } from 'react';
import { usePosts } from '../context/PostContext.jsx';

const PostList = () => {
  const { posts, loading, removePost } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {currentPosts.map((post) => (
          <div key={post.id} className="relative bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex flex-col justify-between">
            <button 
              onClick={() => removePost(post.id)}
              className="absolute top-2 right-4 text-red-400 hover:text-red-600 text-2xl font-light"
            >
              ×
            </button>
            
            <div>
              <h3 className="font-bold text-lg leading-tight mb-2 pr-4 line-clamp-2 uppercase">
                {post.title}
              </h3>
              <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                {post.body}
              </p>
              <span className="text-slate-300 text-xs block mb-4">
                Mon, 21 Dec 2020 14:57 GMT
              </span>
            </div>

            <div className="w-full h-40 bg-slate-200 rounded overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${post.id}/400/250`} 
                alt="post" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center mt-10 gap-2">
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          className="px-4 py-2 bg-white rounded shadow-sm disabled:opacity-50"
        >
          Previous
        </button>
        
        {[...Array(totalPages)].slice(0, 5).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-10 h-10 rounded shadow-sm ${currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-white'}`}
          >
            {i + 1}
          </button>
        ))}

        <button 
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="px-4 py-2 bg-white rounded shadow-sm disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PostList;