import { ArrowRight, CheckCircle, Users, Clock, BarChart3, Filter, Database, Shield } from 'lucide-react'

export default function PlatformPage() {
  return (
    <>
      <style>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .sqyid-fade-up { 
          animation: sqyid-fade-up 0.7s ease-out forwards; 
          opacity: 0; 
        }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }
        
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-content {
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
        
        @keyframes count-up {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .stat-counter {
          animation: count-up 1.2s ease-out forwards;
        }
        
        .feature-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-elevated);
        }
        
        .comparison-matrix {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease-out;
        }
        .comparison-matrix.expanded {
          max-height: 400px;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .sqyid-fade-up,
          .marquee-content,
          .stat-counter,
          .feature-card,
          .comparison-matrix {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
      
      <main className="min-h-screen bg-sqyid-bg">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-mesh">
          <div className="container mx-auto px-4 py-20 lg:py-32">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column - Copy */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="sqyid-fade-up">
                    <span className="inline-block px-3 py-1 text-xs uppercase tracking-wider font-body text-sqyid-secondary bg-sqyid-surface border border-sqyid-border rounded-full">
                      Enterprise Evaluation Platform
                    </span>
                  </div>
                  
                  <h1 className="sqyid-fade-up delay-1 font-display text-4xl lg:text-6xl text-sqyid-primary leading-tight">
                    STREAMLINE SOFTWARE
                    <br />
                    PROCUREMENT DECISIONS
                  </h1>
                  
                  <p className="sqyid-fade-up delay-2 font-body text-lg text-sqyid-secondary max-w-lg">
                    Purpose-built for technical evaluators and procurement teams who need structured 
                    product narratives, integrated social proof, and conversion-optimized evaluation flows.
                  </p>
                </div>
                
                <div className="sqyid-fade-up delay-3 flex flex-col sm:flex-row gap-4">
                  <button className="px-6 py-3 bg-sqyid-cta text-sqyid-cta-text font-body font-medium rounded-lg hover:shadow-[0_0_20px_var(--color-accent-glow)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]">
                    Request Demo
                    <ArrowRight className="inline ml-2 w-4 h-4" />
                  </button>
                  <button className="px-6 py-3 text-sqyid-primary border border-sqyid-border rounded-lg hover:bg-sqyid-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]">
                    Free trial
                  </button>
                </div>
              </div>
              
              {/* Right Column - Technical Visualization */}
              <div className="sqyid-fade-up delay-4">
                <div className="relative bg-sqyid-surface border border-sqyid-border rounded-2xl p-8 shadow-[0_0_40px_var(--color-accent-glow)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-body text-sm text-sqyid-secondary">Evaluation Matrix</span>
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-sqyid-accent"></div>
                        <div className="w-3 h-3 rounded-full bg-sqyid-secondary"></div>
                        <div className="w-3 h-3 rounded-full bg-sqyid-secondary"></div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-sqyid-surface-alt rounded p-3">
                          <div className="w-full h-2 bg-sqyid-accent rounded mb-2"></div>
                          <div className="text-xs text-sqyid-secondary">Security</div>
                        </div>
                        <div className="bg-sqyid-surface-alt rounded p-3">
                          <div className="w-3/4 h-2 bg-sqyid-border rounded mb-2"></div>
                          <div className="text-xs text-sqyid-secondary">Integration</div>
                        </div>
                        <div className="bg-sqyid-surface-alt rounded p-3">
                          <div className="w-full h-2 bg-sqyid-accent rounded mb-2"></div>
                          <div className="text-xs text-sqyid-secondary">Scalability</div>
                        </div>
                      </div>
                      
                      <div className="bg-sqyid-surface-alt rounded p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-body text-sqyid-primary">Technical Requirements</span>
                          <CheckCircle className="w-4 h-4 text-sqyid-accent" />
                        </div>
                        <div className="space-y-1">
                          <div className="w-full h-1 bg-sqyid-border rounded"></div>
                          <div className="w-4/5 h-1 bg-sqyid-border rounded"></div>
                          <div className="w-3/5 h-1 bg-sqyid-border rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Social Proof Marquee */}
        <section className="py-8 border-y border-sqyid-border bg-sqyid-surface">
          <div className="overflow-hidden">
            <div className="marquee-content flex whitespace-nowrap">
              <span className="font-display text-2xl text-sqyid-secondary mr-12">
                TECHNICAL EVALUATION ✦ PROCUREMENT WORKFLOWS ✦ FEATURE COMPARISON ✦ 
                SLA ASSESSMENT ✦ INTEGRATION TESTING ✦ SECURITY AUDIT ✦ 
                ROI ANALYSIS ✦ VENDOR SCORING ✦ TECHNICAL EVALUATION ✦ 
                PROCUREMENT WORKFLOWS ✦ FEATURE COMPARISON ✦ SLA ASSESSMENT ✦
              </span>
            </div>
          </div>
        </section>
        
        {/* Services/Features - Bento Grid */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl lg:text-5xl text-sqyid-primary mb-6">
                BUILT FOR TECHNICAL BUYERS
              </h2>
              <p className="font-body text-lg text-sqyid-secondary max-w-2xl mx-auto">
                Every feature designed to cut evaluation time and surface the technical 
                details procurement teams actually need.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {/* Anchor Card - Large */}
              <div 
                className="md:col-span-2 md:row-span-2 bg-sqyid-surface border-l-4 border-sqyid-accent rounded-2xl p-8 feature-card cursor-pointer"
                onClick={() => {
                  const matrix = document.getElementById('comparison-matrix');
                  matrix?.classList.toggle('expanded');
                }}
              >
                <div className="h-full flex flex-col">
                  <div className="mb-6">
                    <Filter className="w-8 h-8 text-sqyid-accent mb-4" />
                    <h3 className="font-display text-2xl lg:text-3xl text-sqyid-primary mb-4">
                      FEATURE COMPARISON MATRIX
                    </h3>
                    <p className="font-body text-sqyid-secondary">
                      Side-by-side technical specifications with expandable detail views. 
                      Click any feature to drill into implementation requirements.
                    </p>
                  </div>
                  
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-sqyid-surface-alt rounded p-3 text-center">
                        <div className="text-lg font-display text-sqyid-accent">98%</div>
                        <div className="text-xs text-sqyid-secondary">Coverage</div>
                      </div>
                      <div className="bg-sqyid-surface-alt rounded p-3 text-center">
                        <div className="text-lg font-display text-sqyid-accent">15min</div>
                        <div className="text-xs text-sqyid-secondary">Setup</div>
                      </div>
                    </div>
                    
                    <div id="comparison-matrix" className="comparison-matrix bg-sqyid-surface-alt rounded p-4">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="font-body text-sqyid-primary">Security Standards</div>
                        <div className="font-body text-sqyid-secondary">SOC2, HIPAA, FedRAMP</div>
                        
                        <div className="font-body text-sqyid-primary">API Rate Limits</div>
                        <div className="font-body text-sqyid-secondary">10k requests/hour</div>
                        
                        <div className="font-body text-sqyid-primary">Data Retention</div>
                        <div className="font-body text-sqyid-secondary">7 years configurable</div>
                        
                        <div className="font-body text-sqyid-primary">SSO Integration</div>
                        <div className="font-body text-sqyid-secondary">SAML, OIDC, LDAP</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Supporting Cards */}
              <div className="bg-sqyid-surface-alt border-l-4 border-sqyid-border rounded-2xl p-6 feature-card hover:border-sqyid-accent transition-colors">
                <Database className="w-6 h-6 text-sqyid-accent mb-4" />
                <h3 className="font-display text-xl text-sqyid-primary mb-3">
                  API ACCESS
                </h3>
                <p className="font-body text-sm text-sqyid-secondary">
                  RESTful API with GraphQL support. Rate limiting and authentication built for enterprise scale.
                </p>
              </div>
              
              <div className="bg-sqyid-surface-alt border-l-4 border-sqyid-border rounded-2xl p-6 feature-card hover:border-sqyid-accent transition-colors">
                <Shield className="w-6 h-6 text-sqyid-accent mb-4" />
                <h3 className="font-display text-xl text-sqyid-primary mb-3">
                  SECURITY AUDIT
                </h3>
                <p className="font-body text-sm text-sqyid-secondary">
                  Comprehensive security assessment with penetration testing and compliance verification.
                </p>
              </div>
              
              <div className="md:col-span-2 bg-sqyid-accent-light border-l-4 border-sqyid-accent rounded-2xl p-6 feature-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-xl text-sqyid-primary">
                    EVALUATION CHECKLIST
                  </h3>
                  <BarChart3 className="w-6 h-6 text-sqyid-accent" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent mr-2" />
                    <span className="font-body text-sqyid-secondary">Technical requirements mapped</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-sqyid-accent mr-2" />
                    <span className="font-body text-sqyid-secondary">Integration timeline estimated</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-4 h-4 border border-sqyid-border rounded-full mr-2"></div>
                    <span className="font-body text-sqyid-secondary">Procurement approval pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Stats Row */}
        <section className="py-16 bg-sqyid-surface">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="font-display text-4xl lg:text-5xl text-sqyid-accent stat-counter">
                  68%
                </div>
                <div className="font-body text-sqyid-secondary">
                  Faster procurement cycles
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="font-display text-4xl lg:text-5xl text-sqyid-accent stat-counter">
                  15min
                </div>
                <div className="font-body text-sqyid-secondary">
                  Average evaluation setup
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="font-display text-4xl lg:text-5xl text-sqyid-accent stat-counter">
                  99.8%
                </div>
                <div className="font-body text-sqyid-secondary">
                  Technical accuracy rating
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* About/Story - Editorial Split */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-[3fr_2fr] gap-16 items-start">
              {/* Wide Column - Pull Quote */}
              <div className="space-y-8">
                <blockquote className="font-display text-3xl lg:text-4xl text-sqyid-primary italic leading-tight border-l-4 border-sqyid-accent pl-8">
                  "Every procurement decision starts with a technical evaluation. 
                  We built SQYID to give evaluators the structured narrative and 
                  integrated proof points they need to recommend with confidence."
                </blockquote>
                
                <div className="border-l-4 border-sqyid-accent pl-8">
                  <div className="font-body text-sm uppercase tracking-wider text-sqyid-secondary mb-2">
                    Technical Philosophy
                  </div>
                  <p className="font-body text-sqyid-primary text-lg">
                    Founded {new Date().getFullYear() - 1} by procurement veterans who understood 
                    that enterprise software decisions needed better tooling than spreadsheets and email threads.
                  </p>
                </div>
              </div>
              
              {/* Narrow Column */}
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-sqyid-primary mb-4">
                    BUILT BY BUYERS
                  </h2>
                  <p className="font-body text-sqyid-secondary mb-6">
                    Our team has managed enterprise software evaluations for companies 
                    ranging from 500 to 50,000 employees. We know the difference between 
                    vendor marketing and technical reality.
                  </p>
                </div>
                
                <div className="bg-sqyid-surface border border-sqyid-border rounded-lg p-4">
                  <div className="font-body text-sm text-sqyid-secondary mb-1">Contact</div>
                  <div className="font-body text-sqyid-primary">email@email.com</div>
                  <div className="font-body text-sqyid-primary">123-123-1234</div>
                  <div className="font-body text-sqyid-secondary text-sm mt-2">Mon–Fri 8am–5pm</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section - Split */}
        <section className="py-20 lg:py-32 bg-sqyid-surface">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column - Copy */}
              <div className="space-y-6">
                <h2 className="font-display text-3xl lg:text-4xl text-sqyid-primary">
                  START YOUR EVALUATION
                </h2>
                <p className="font-body text-lg text-sqyid-secondary">
                  See how SQYID streamlines your procurement process with structured 
                  technical narratives and integrated vendor assessment tools.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mr-3" />
                    <span className="font-body text-sqyid-secondary">15-minute technical demo</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mr-3" />
                    <span className="font-body text-sqyid-secondary">Custom evaluation framework</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mr-3" />
                    <span className="font-body text-sqyid-secondary">Implementation timeline review</span>
                  </div>
                </div>
              </div>
              
              {/* Right Column - Form */}
              <div className="bg-sqyid-bg border border-sqyid-border rounded-2xl p-8">
                <form className="space-y-4">
                  <div>
                    <label className="block font-body text-sm text-sqyid-secondary mb-2">
                      Company Email
                    </label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg font-body text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent"
                      placeholder="evaluator@company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block font-body text-sm text-sqyid-secondary mb-2">
                      Company Size
                    </label>
                    <select className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg font-body text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent">
                      <option>100-500 employees</option>
                      <option>500-1000 employees</option>
                      <option>1000-5000 employees</option>
                      <option>5000+ employees</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block font-body text-sm text-sqyid-secondary mb-2">
                      Evaluation Timeline
                    </label>
                    <select className="w-full px-4 py-3 bg-sqyid-surface border border-sqyid-border rounded-lg font-body text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent">
                      <option>Next 30 days</option>
                      <option>Next quarter</option>
                      <option>Next 6 months</option>
                      <option>Researching options</option>
                    </select>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full px-6 py-3 bg-sqyid-cta text-sqyid-cta-text font-body font-medium rounded-lg hover:shadow-[0_0_20px_var(--color-accent-glow)] transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
                  >
                    Request Demo
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}