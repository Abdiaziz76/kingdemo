export default function ProjectHighlights() {
  const highlights = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
        </svg>
      ),
      title: "Spacious Living",
      description: "2 & 3 bedroom apartments ranging from 108–142 sqm with modern layouts and premium finishes",
      accent: "bg-blue-50 border-blue-100"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      title: "Prime Location",
      description: "Located in the heart of Kilimani, near Yaya Center, CBD, and international embassies",
      accent: "bg-emerald-50 border-emerald-100"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
      title: "High-Speed Lifts",
      description: "Modern elevator systems ensuring quick and convenient access to all floors",
      accent: "bg-purple-50 border-purple-100"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
      title: "Backup Power",
      description: "Uninterrupted power supply with backup generators for essential services",
      accent: "bg-amber-50 border-amber-100"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: "24/7 Security",
      description: "Round-the-clock professional security with CCTV surveillance and access control",
      accent: "bg-red-50 border-red-100"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 9h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75" />
        </svg>
      ),
      title: "Rooftop Amenities",
      description: "Exclusive rooftop facilities including gym, recreational areas, and children's play space",
      accent: "bg-indigo-50 border-indigo-100"
    }
  ];

  return (
    <section className="py-24 bg-accent">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border border-gray-200">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-gray-800 font-medium tracking-wide text-sm uppercase">
              Features
            </span>
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight">
            Why Choose
            <span className="block text-primary font-light italic">Kings Courtyard?</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Experience luxury living with world-class amenities and strategic location 
            in the heart of Kilimani, where sophistication meets convenience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className={`group relative bg-white rounded-3xl p-8 border transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${highlight.accent}`}
            >
              {/* Icon Container */}
              <div className="mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {highlight.icon}
                </div>
              </div>
              
              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-gray-900 mb-4 group-hover:text-primary transition-colors duration-300">
                {highlight.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed font-light group-hover:text-gray-700 transition-colors duration-300">
                {highlight.description}
              </p>
              
              {/* Subtle Decoration */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Premium Stats Section */}
        <div className="relative overflow-hidden">
          <div className="bg-gradient-to-br from-secondary via-secondary to-gray-800 rounded-3xl p-12 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                <defs>
                  <pattern id="stats-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill="currentColor"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#stats-pattern)"/>
              </svg>
            </div>
            
            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
              <div className="space-y-3">
                <div className="text-4xl lg:text-5xl font-light text-primary font-serif">108-142</div>
                <div className="text-white/80 text-sm uppercase tracking-widest font-medium">Square Meters</div>
                <div className="w-8 h-px bg-primary mx-auto"></div>
              </div>
              
              <div className="space-y-3">
                <div className="text-4xl lg:text-5xl font-light text-primary font-serif">2-3</div>
                <div className="text-white/80 text-sm uppercase tracking-widest font-medium">Bedrooms</div>
                <div className="w-8 h-px bg-primary mx-auto"></div>
              </div>
              
              <div className="space-y-3">
                <div className="text-4xl lg:text-5xl font-light text-primary font-serif">24/7</div>
                <div className="text-white/80 text-sm uppercase tracking-widest font-medium">Security</div>
                <div className="w-8 h-px bg-primary mx-auto"></div>
              </div>
              
              <div className="space-y-3">
                <div className="text-4xl lg:text-5xl font-light text-primary font-serif">100%</div>
                <div className="text-white/80 text-sm uppercase tracking-widest font-medium">Backup Power</div>
                <div className="w-8 h-px bg-primary mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
