import { useState, useEffect, useRef } from 'react';

// Client case data
const cases = [
  {
    id: 1,
    name: '科技先锋',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Technology%20company%20logo%20simple%20modern&sign=c22a639df20cfea27b69e3ec38e5d9e6',
    category: '科技',
    result: '官网流量提升200%'
  },
  {
    id: 2,
    name: '时尚前沿',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Fashion%20brand%20logo%20elegant%20minimalist&sign=a17048575899d023bb086371aadaae7e',
    category: '时尚',
    result: '社媒粉丝增长10万+'
  },
  {
    id: 3,
    name: '美食联盟',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Food%20industry%20logo%20warm%20friendly&sign=1c5cef50405ca33e580f12fe3281e794',
    category: '餐饮',
    result: '直播销售额提升300%'
  },
  {
    id: 4,
    name: '健康生活',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Health%20and%20wellness%20logo%20fresh%20natural&sign=a7957d509124410c05c425e7477ba868',
    category: '健康',
    result: '品牌曝光量提升500%'
  },
  {
    id: 5,
    name: '教育未来',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Education%20institution%20logo%20professional%20trustworthy&sign=794917c13db155b223a4267c3ca90759',
    category: '教育',
    result: '课程转化率提升45%'
  },
  {
    id: 6,
    name: '金融智慧',
    logo: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Financial%20services%20logo%20stable%20reliable&sign=42dba140cac729f9dd46e21efa7c9642',
    category: '金融',
    result: '客户咨询量提升80%'
  }
];

export default function CasesSection() {
  const [isVisible, setIsVisible] = useState(false);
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
  
  return (
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">他们选择了我们，并取得了成功</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            来自不同行业的领先企业，通过我们的数字营销解决方案实现业务增长
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {cases.map((client, index) => (
            <div 
              key={client.id}
              className={`flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <img 
                  src={client.logo} 
                  alt={`${client.name} logo`} 
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <h4 className="text-center font-medium text-gray-900 mb-1">{client.name}</h4>
              <p className="text-xs text-center text-gray-500 mb-2">{client.category}</p>
              <p className="text-xs text-center text-green-600 font-medium">{client.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}