import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  
  // Simulate video loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video/Image Background with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for video background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-gray-900/70 z-10"></div>
        <img 
          src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Digital%20marketing%20services%20showcase%20with%20website%20interfaces%20and%20social%20media%20platforms&sign=77b977d9783d26cec35c7fa79b3eba00" 
          alt="Digital marketing showcase" 
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      
      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
            一站式数字营销解决方案
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            从0到1，为您打造官网、公众号、短视频与直播全链路影响力
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-400">
            <Link 
              to="/services" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <span>了解套餐报价</span>
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-white/10 flex items-center justify-center gap-2">
              <i className="fa-solid fa-play-circle"></i>
              <span>观看视频介绍</span>
            </button>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <i className="fa-solid fa-chevron-down text-white/80 text-2xl"></i>
          </div>
        </div>
      </div>
    </section>
  );
}