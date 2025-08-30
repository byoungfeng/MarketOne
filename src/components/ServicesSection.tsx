import { useState, useEffect, useRef } from 'react';

// Service data
const services = [
  {
    icon: 'fa-globe',
    title: '官网建设',
    description: '专业形象，流量基石',
    delay: 100
  },
  {
    icon: 'fa-weixin',
    title: '公众号搭建',
    description: '内容沉淀，私域运营',
    delay: 200
  },
  {
    icon: 'fa-video',
    title: '抖音/快手起号',
    description: '爆款内容，快速涨粉',
    delay: 300
  },
  {
    icon: 'fa-circle-play',
    title: '无人直播',
    description: '24小时不停歇，降本增效',
    delay: 400
  }
];

export default function ServicesSection() {
  const [visibleServices, setVisibleServices] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Handle scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger animations for each service with delay
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleServices(prev => [...prev, index]);
              }, services[index].delay);
            });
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
  
  return (
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">我们的专业领域</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            全方位数字营销服务，满足您不同阶段的业务需求
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 ${
                visibleServices.includes(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${services[index].delay}ms` }}
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600 text-2xl mx-auto">
                <i className={`fa-solid ${service.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-center">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}