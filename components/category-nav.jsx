// export function CategoryNav() {
//   const categories = [
//     {
//       name: 'Category',
//       icon: (
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
//         </svg>
//       )
//     },
//     {
//       name: 'Flight',
//       icon: (
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//         </svg>
//       )
//     },
//     {
//       name: 'Bill',
//       icon: (
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//         </svg>
//       )
//     },
//     {
//       name: 'Data plan',
//       icon: (
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//         </svg>
//       )
//     },
//     {
//       name: 'Top Up',
//       icon: (
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
//         </svg>
//       )
//     }
//   ]

//   return (
//     <div className="px-4 py-6">
//       <div className="flex justify-between items-center">
//         {categories.map((category, index) => (
//           <button
//             key={index}
//             className="flex flex-col items-center gap-2 group"
//           >
//             <div className="text-gray-700 group-hover:text-red-500 transition">
//               {category.icon}
//             </div>
//             <span className="text-xs text-gray-600 group-hover:text-red-500 transition">
//               {category.name}
//             </span>
//           </button>
//         ))}
//       </div>
//       {/* Indicator dots */}
//       <div className="flex justify-center gap-1.5 mt-4">
//         <div className="w-2 h-2 rounded-full bg-gray-900"></div>
//         <div className="w-2 h-2 rounded-full bg-gray-300"></div>
//       </div>
//     </div>
//   )
// }
'use client'

import { useState } from 'react'

export function CategoryNav() {
  const videos = [
    { id: 1, title: 'Testimoni 1', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, title: 'Testimoni 2', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 3, title: 'Testimoni 3', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ]

  const [currentVideo, setCurrentVideo] = useState(0)

  return (
    <div>
    <div className='text-2xl font-bold pl-3 text-gray-600'>Testimoni</div>
    <div className="px-4 py-6">
      {/* Video Player Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="relative aspect-video bg-gray-900">
          <iframe
            src={videos[currentVideo].url}
            title={videos[currentVideo].title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        
        {/* Video Title */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-3">{videos[currentVideo].title}</h3>
          
          {/* Video Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {videos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => setCurrentVideo(index)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  currentVideo === index
                    ? 'bg-gradient-to-r from-[#EDE920] to-[#E25A12] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Video {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
                  </div>
  )
}
