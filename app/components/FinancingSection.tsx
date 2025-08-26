'use client';

export default function FinancingSection() {
  const scrollToForm = () => {
    const formElement = document.getElementById('lead-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const paymentPlans = [
    {
      title: "Flexible Installments",
      description: "Up to 30 months payment plan",
      features: [
        "Low initial deposit",
        "Manageable monthly payments",
        "Construction-linked payments",
        "No hidden charges"
      ],
      highlight: "Most Popular"
    },
    {
      title: "Cash Purchase",
      description: "One-time payment option",
      features: [
        "Immediate ownership transfer",
        "Cash discount available",
        "Priority unit selection",
        "Fast-track completion"
      ],
      highlight: "Best Value"
    },
    {
      title: "Mortgage Financing",
      description: "Partner bank financing",
      features: [
        "Pre-approved options",
        "Competitive interest rates",
        "Up to 90% financing",
        "Quick approval process"
      ],
      highlight: "Low Interest"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-3 bg-gray-100 px-6 py-3 rounded-full shadow-sm border border-gray-200">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-gray-800 font-medium tracking-wide text-sm uppercase">
              Investment
            </span>
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight">
            Flexible Payment
            <span className="block text-primary font-light italic">Options</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            We make luxury affordable with installment plans up to 30 months. 
            Choose the payment option that perfectly aligns with your financial goals.
          </p>
        </div>

        {/* Payment Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {paymentPlans.map((plan, index) => (
            <div key={index} className="group relative">
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    {plan.highlight}
                  </span>
                </div>
              )}
              
              <div className={`relative bg-white rounded-3xl p-8 h-full border-2 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-3 ${
                plan.highlight 
                  ? 'border-primary shadow-xl scale-105' 
                  : 'border-gray-100 hover:border-primary/30'
              }`}>
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-12 translate-x-12 group-hover:bg-primary/10 transition-colors duration-300"></div>
                
                <div className="relative">
                  <div className="text-center mb-8 space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-gray-900 group-hover:text-primary transition-colors duration-300">
                      {plan.title}
                    </h3>
                    <p className="text-gray-600 font-light">{plan.description}</p>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-gray-700">
                        <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                          <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="font-light leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={scrollToForm}
                    className="w-full bg-gray-900 hover:bg-primary text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform group-hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Pricing Section */}
        <div className="relative overflow-hidden">
          <div className="bg-gradient-to-br from-secondary via-secondary to-gray-800 rounded-3xl p-12 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                <defs>
                  <pattern id="pricing-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="1" fill="currentColor"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#pricing-pattern)"/>
              </svg>
            </div>
            
            <div className="relative text-center space-y-8">
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                Starting from <span className="text-primary font-light italic">Kshs 13.5M</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-2xl font-serif font-light text-white mb-2">2 Bedroom Apartments</div>
                  <div className="text-white/80 font-light">108 sqm • From Kshs 13.5M</div>
                  <div className="w-12 h-px bg-primary mt-4 mx-auto"></div>
                </div>
                
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="text-2xl font-serif font-light text-white mb-2">3 Bedroom Apartments</div>
                  <div className="text-white/80 font-light">142 sqm • From Kshs 18.5M</div>
                  <div className="w-12 h-px bg-primary mt-4 mx-auto"></div>
                </div>
              </div>
              
              <button 
                onClick={scrollToForm}
                className="bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/25"
              >
                Speak to a Sales Executive
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-serif font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">Licensed Developer</h4>
            <p className="text-gray-600 font-light leading-relaxed">Fully licensed and regulated by relevant authorities</p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-serif font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">Transparent Pricing</h4>
            <p className="text-gray-600 font-light leading-relaxed">No hidden fees or surprise charges</p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <svg className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            </div>
            <h4 className="font-serif font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">Expert Support</h4>
            <p className="text-gray-600 font-light leading-relaxed">Dedicated sales team to guide you</p>
          </div>
        </div>
      </div>
    </section>
  );
}
