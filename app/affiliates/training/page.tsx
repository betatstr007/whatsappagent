import { PlayCircle, Clock, Star, BookOpen } from 'lucide-react';

export default function CreatorTraining() {
  const videos = [
    { title: "Getting Started with ViralSpike", duration: "12:45", category: "Basics", thumb: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" },
    { title: "Maximizing Instagram Reels Conversions", duration: "18:20", category: "Social Media", thumb: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1000&auto=format&fit=crop" },
    { title: "The 10k/Month Affiliate Strategy", duration: "24:10", category: "Advanced", thumb: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1000&auto=format&fit=crop" },
    { title: "WhatsApp Automation for Creators", duration: "15:30", category: "Tools", thumb: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=1000&auto=format&fit=crop" },
    { title: "Writing Copy that Converts", duration: "21:05", category: "Marketing", thumb: "https://images.unsplash.com/photo-1455390582262-044cdead2708?q=80&w=1000&auto=format&fit=crop" },
    { title: "Analyzing Your Dashboard Metrics", duration: "09:50", category: "Analytics", thumb: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Creator Training Center</h1>
          <p className="text-gray-400 mt-1">Learn how to maximize your earnings with expert strategies.</p>
        </div>
        <div className="flex gap-3">
          <span className="px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm font-medium flex items-center gap-2">
            <Star size={16} /> Beginner Friendly
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {videos.map((video, i) => (
          <div key={i} className="group bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition-colors backdrop-blur-sm cursor-pointer">
            <div className="relative aspect-video overflow-hidden">
              <img src={video.thumb} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle size={48} className="text-white drop-shadow-lg" />
              </div>
              <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium text-white flex items-center gap-1">
                <Clock size={12} />
                {video.duration}
              </div>
              <div className="absolute top-3 left-3 bg-green-500/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-950">
                {video.category}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-100 group-hover:text-green-400 transition-colors line-clamp-2">
                {video.title}
              </h3>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <BookOpen size={16} />
                <span>Video Lesson</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
