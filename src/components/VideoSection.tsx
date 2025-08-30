import { useState, useEffect, useRef } from 'react';

export default function VideoSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Handle scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control the video playback
  };
  
  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">一分钟，了解我们如何工作</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            观看视频，了解我们如何为您的企业打造全方位数字营销解决方案
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div 
            className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-1000 transform hover:shadow-blue-500/10 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Video thumbnail */}
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Video%20thumbnail%20for%20digital%20marketing%20services%20introduction&sign=375a36d51ab9ad576ebc91b0d41b0dc9" 
              alt="Video thumbnail" 
              className="w-full h-auto"
            />
            
            {/* Play button overlay */}
            <div 
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/30 transition-colors cursor-pointer"
            >
              <div className={`w-20 h-20 rounded-full bg-white/90 flex items-center justify-center transform transition-transform ${isPlaying ? 'scale-90' : 'hover:scale-110'}`}>
                <i className={`fa-solid fa-play text-blue-600 text-2xl ml-1 ${isPlaying ? 'fa-pause ml-0' : ''}`}></i>
              </div>
            </div>
            
            {/* Video controls overlay */}
            {isPlaying && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="text-white text-sm">01:24 / 05:36</div>
                  <div className="flex space-x-4 text-white">
                    <button className="hover:text-blue-400 transition-colors"><i className="fa-solid fa-volume-up"></i></button>
                    <button className="hover:text-blue-400 transition-colors"><i className="fa-solid fa-expand"></i></button>
                  </div>
                </div>
                <div className="w-full bg-gray-600/50 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}