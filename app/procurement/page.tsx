import { CheckCircle2, Clock, FileCheck, Users, ArrowRight, ChevronDown, ChevronRight } from 'lucide-react'

export default function ProcurementPage() {
  return (
    <div className="min-h-screen bg-sqyid-bg text-sqyid-primary">
      <style jsx>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes sqyid-matrix-expand {
          from { max-height: 120px; }
          to   { max-height: 400px; }
        }
        
        @keyframes sqyid-stripe-extend {
          from { height: 20px; }
          to   { height: 100%; }
        }
        
        .sqyid-fade-up { 
          animation: sqyid-fade-up 0.7s ease-out forwards; 
          opacity: 0; 
        }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }
        
        .matrix-card {
          max-height: 120px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .matrix-card:hover {
          max-height: 400px;
          transform: translateY(-4px);
        }
        
        .matrix-card:hover .accent-stripe::before {
          animation: sqyid-stripe-extend 0.3s ease-out forwards;
        }
        
        .accent-stripe {
          position: relative;
        }
        
        .accent-stripe::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 20px;
          background: var(--color-accent);
          border-radius: 0 2px 2px 0;
        }
        
        .checklist-progress::before {
          content: '';
          position: absolute;
          left: 12px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--color-border);
        }
        
        .checklist-progress::after {
          content: '';
          position: absolute;
          left: 12px;
          top: 0;
          width: 2px;
          height: 60%;
          background: var(--color-accent);
        }
        
        @media (prefers-reduced-motion: reduce) {
          .sqyid-fade-up { opacity: 1; }
          .matrix-card { transition: none; }
          .matrix-card:hover { transform: none; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-mesh"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="sqyid-fade-up">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-sqyid-surface-alt border border-sqyid-border text-sm font-body text-sqyid-secondary">
                  <Users className="w-4 h-4 mr-2" />
                  Built for Enterprise Procurement Teams
                </div>
              </div>
              
              <div className="space-y-6">
                <h1 className="font-display text-5xl lg:text-7xl leading-none tracking-tight sqyid-fade-up delay-1">
                  CUT EVALUATION
                  <span className="block text-sqyid-accent">TIME IN HALF</span>
                </h1>
                
                <p className="text-xl text-sqyid-secondary font-body max-w-lg sqyid-fade-up delay-2">
                  Stop drowning in vendor spreadsheets. SQYID delivers structured product narratives 
                  and integrated social proof that procurement teams actually need.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 sqyid-fade-up delay-3">
                <button className="bg-sqyid-cta text-sqyid-cta-text px-8 py-4 rounded-xl font-body font-medium shadow-lg shadow-sqyid-accent-glow hover:shadow-xl hover:shadow-sqyid-accent-glow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
                  Request Demo Today
                </button>
                <button className="text-sqyid-primary border border-sqyid-border px-8 py-4 rounded-xl font-body font-medium hover:bg-sqyid-surface-alt transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg">
                  Start Free Trial
                </button>
              </div>
            </div>
            
            <div className="sqyid-fade-up delay-4">
              <div className="aspect-square bg-sqyid-surface-alt rounded-2xl shadow-xl shadow-sqyid-accent-glow/20 p-8 border border-sqyid-border">
                <div className="grid grid-cols-3 gap-3 h-full">
                  <div className="bg-sqyid-bg rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-sqyid-accent rounded opacity-80"></div>
                  </div>
                  <div className="bg-sqyid-bg rounded-lg flex items-center justify-center">
                    <div className="w-8 h-2 bg-sqyid-border rounded"></div>
                  </div>
                  <div className="bg-sqyid-bg rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-sqyid-accent rounded-full"></div>
                  </div>
                  <div className="col-span-2 bg-sqyid-bg rounded-lg p-3">
                    <div className="space-y-2">
                      <div className="w-full h-2 bg-sqyid-accent rounded"></div>
                      <div className="w-3/4 h-2 bg-sqyid-border rounded"></div>
                      <div className="w-1/2 h-2 bg-sqyid-border rounded"></div>
                    </div>
                  </div>
                  <div className="bg-sqyid-bg rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-sqyid-accent" />
                  </div>
                  <div className="col-span-3 bg-sqyid-bg rounded-lg p-3">
                    <div className="grid grid-cols-4 gap-2">
                      <div className="h-2 bg-sqyid-accent rounded"></div>
                      <div className="h-2 bg-sqyid-border rounded"></div>
                      <div className="h-2 bg-sqyid-border rounded"></div>
                      <div className="h-2 bg-sqyid-accent rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Line */}
      <section className="py-8 border-t border-b border-sqyid-border bg-sqyid-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-sqyid-secondary font-body text-sm">
            <strong className="text-sqyid-accent font-medium">2,400+</strong> enterprise evaluations completed • 
            <strong className="text-sqyid-accent font-medium ml-2">78%</strong> faster vendor comparison • 
            <strong className="text-sqyid-accent font-medium ml-2">45-day</strong> average procurement cycle
          </p>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-6xl leading-tight mb-6">
              EVALUATION MATRIX
            </h2>
            <p className="text-xl text-sqyid-secondary font-body max-w-3xl mx-auto">
              Hover over each evaluation category to reveal the technical specifications 
              your procurement team needs to make confident decisions.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                category: "SECURITY AUDIT",
                preview: "SOC 2 Type II, GDPR compliant",
                specs: [
                  "SOC 2 Type II certification current",
                  "GDPR and CCPA compliant data handling",
                  "256-bit AES encryption at rest",
                  "TLS 1.3 encryption in transit",
                  "Multi-factor authentication required",
                  "Role-based access controls",
                  "Automated security monitoring",
                  "Annual penetration testing",
                  "Data residency options available",
                  "99.9% infrastructure uptime SLA"
                ]
              },
              {
                category: "API ACCESS",
                preview: "REST API, webhooks, rate limiting",
                specs: [
                  "RESTful API with OpenAPI 3.0 spec",
                  "GraphQL endpoint for complex queries",
                  "Webhook support for real-time updates",
                  "10,000 requests/hour standard limit",
                  "Custom rate limiting available",
                  "API key and OAuth 2.0 authentication",
                  "Comprehensive SDK libraries",
                  "Sandbox environment included",
                  "99.95% API uptime guarantee",
                  "24/7 developer support channel"
                ]
              },
              {
                category: "ENTERPRISE LICENSING",
                preview: "Volume pricing, MSA templates",
                specs: [
                  "Tiered volume pricing available",
                  "Master Service Agreement templates",
                  "Custom contract terms negotiable",
                  "Enterprise SSO integration",
                  "Dedicated customer success manager",
                  "Priority technical support",
                  "Custom training programs",
                  "Quarterly business reviews",
                  "White-label options available",
                  "Implementation consulting included"
                ]
              }
            ].map((item, index) => (
              <div key={index} className="matrix-card bg-sqyid-surface-alt rounded-xl p-6 accent-stripe border border-sqyid-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-xl text-sqyid-primary">{item.category}</h3>
                  <ChevronDown className="w-5 h-5 text-sqyid-secondary" />
                </div>
                
                <p className="text-sqyid-secondary font-body mb-6">{item.preview}</p>
                
                <div className="space-y-3">
                  <div className="text-sm font-body text-sqyid-secondary mb-4">Technical Specifications:</div>
                  {item.specs.map((spec, specIndex) => (
                    <div key={specIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-sqyid-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm font-body text-sqyid-secondary">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Procurement Timeline */}
      <section className="py-20 lg:py-32 bg-sqyid-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl lg:text-6xl leading-tight mb-8">
                PROCUREMENT
                <span className="block text-sqyid-accent">TIMELINE</span>
              </h2>
              <p className="text-xl text-sqyid-secondary font-body">
                Track your evaluation progress through each phase of the procurement cycle. 
                SQYID's structured approach keeps stakeholders aligned and decisions on schedule.
              </p>
            </div>
            
            <div className="relative checklist-progress">
              <div className="space-y-8">
                {[
                  {
                    phase: "Initial Assessment",
                    duration: "Days 1-5",
                    status: "complete",
                    description: "Requirements gathering, stakeholder interviews, budget confirmation"
                  },
                  {
                    phase: "Vendor Research",
                    duration: "Days 6-15",
                    status: "complete", 
                    description: "Market analysis, feature comparison, initial vendor outreach"
                  },
                  {
                    phase: "Technical Evaluation",
                    duration: "Days 16-30",
                    status: "active",
                    description: "Demos, proof of concepts, security reviews, integration testing"
                  },
                  {
                    phase: "Commercial Negotiation",
                    duration: "Days 31-40",
                    status: "pending",
                    description: "Contract terms, pricing negotiations, SLA agreements"
                  },
                  {
                    phase: "Final Approval",
                    duration: "Days 41-45",
                    status: "pending",
                    description: "Stakeholder sign-off, legal review, implementation planning"
                  }
                ].map((step, index) => (
                  <div key={index} className="relative flex items-start gap-6">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                      step.status === 'complete' ? 'bg-sqyid-accent border-sqyid-accent' :
                      step.status === 'active' ? 'bg-sqyid-bg border-sqyid-accent' :
                      'bg-sqyid-bg border-sqyid-border'
                    }`}>
                      {step.status === 'complete' && (
                        <CheckCircle2 className="w-4 h-4 text-sqyid-cta-text" />
                      )}
                      {step.status === 'active' && (
                        <div className="w-2 h-2 bg-sqyid-accent rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 pb-8">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-display text-lg text-sqyid-primary">{step.phase}</h3>
                        <span className="text-sm font-body text-sqyid-accent">{step.duration}</span>
                      </div>
                      <p className="text-sm font-body text-sqyid-secondary">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specification Cards */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-6xl leading-tight mb-6">
              TECHNICAL SPECS
            </h2>
            <p className="text-xl text-sqyid-secondary font-body max-w-3xl mx-auto">
              Get the technical details your IT team needs for integration planning and security review.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "SLA GUARANTEE",
                metric: "99.9%",
                unit: "uptime",
                details: "24/7 monitoring with automated failover and disaster recovery protocols"
              },
              {
                title: "SECURITY AUDIT",
                metric: "SOC 2",
                unit: "Type II",
                details: "Annual compliance audits with real-time security monitoring and threat detection"
              },
              {
                title: "API REQUESTS",
                metric: "10K",
                unit: "per hour",
                details: "RESTful API with GraphQL support, comprehensive SDKs, and webhook capabilities"
              },
              {
                title: "DATA RESIDENCY",
                metric: "US/EU",
                unit: "regions",
                details: "Choose your data location with GDPR-compliant processing and encrypted storage"
              }
            ].map((spec, index) => (
              <div key={index} className="group bg-sqyid-surface-alt rounded-xl p-6 border border-sqyid-border hover:border-sqyid-accent transition-all duration-200 hover:shadow-lg hover:shadow-sqyid-accent-glow/20">
                <div className="text-center mb-4">
                  <div className="font-display text-3xl text-sqyid-accent mb-1">{spec.metric}</div>
                  <div className="text-sm font-body text-sqyid-secondary uppercase tracking-wide">{spec.unit}</div>
                </div>
                
                <h3 className="font-display text-lg text-sqyid-primary mb-3 text-center">{spec.title}</h3>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="text-sm font-body text-sqyid-secondary text-center">{spec.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-sqyid-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl lg:text-6xl leading-tight">
                READY TO CUT
                <span className="block text-sqyid-accent">EVALUATION TIME?</span>
              </h2>
              
              <p className="text-xl text-sqyid-secondary font-body">
                Join procurement teams at mid-to-enterprise companies who've reduced their 
                software evaluation cycles by 45 days using SQYID's structured approach.
              </p>
              
              <div className="flex items-center gap-6 pt-4">
                <div className="text-center">
                  <div className="font-display text-2xl text-sqyid-accent">45</div>
                  <div className="text-sm font-body text-sqyid-secondary">Days Saved</div>
                </div>
                <div className="w-px h-12 bg-sqyid-border"></div>
                <div className="text-center">
                  <div className="font-display text-2xl text-sqyid-accent">78%</div>
                  <div className="text-sm font-body text-sqyid-secondary">Faster Comparison</div>
                </div>
                <div className="w-px h-12 bg-sqyid-border"></div>
                <div className="text-center">
                  <div className="font-display text-2xl text-sqyid-accent">24/7</div>
                  <div className="text-sm font-body text-sqyid-secondary">Support</div>
                </div>
              </div>
            </div>
            
            <div className="bg-sqyid-bg rounded-2xl p-8 border border-sqyid-border">
              <h3 className="font-display text-2xl text-sqyid-primary mb-6">Request Demo</h3>
              
              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-sqyid-surface-alt border border-sqyid-border rounded-lg text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <input 
                    type="email" 
                    placeholder="Work Email"
                    className="w-full px-4 py-3 bg-sqyid-surface-alt border border-sqyid-border rounded-lg text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <input 
                    type="text" 
                    placeholder="Company Size (employees)"
                    className="w-full px-4 py-3 bg-sqyid-surface-alt border border-sqyid-border rounded-lg text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none transition-colors duration-200"
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-sqyid-cta text-sqyid-cta-text px-8 py-4 rounded-xl font-body font-medium shadow-lg shadow-sqyid-accent-glow hover:shadow-xl hover:shadow-sqyid-accent-glow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sqyid-accent focus-visible:ring-offset-2 focus-visible:ring-offset-sqyid-bg flex items-center justify-center gap-2"
                >
                  Schedule Demo Call
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
              
              <div className="mt-6 pt-6 border-t border-sqyid-border">
                <p className="text-sm font-body text-sqyid-secondary text-center">
                  Questions? Call <span className="text-sqyid-accent">123-123-1234</span> or email{' '}
                  <span className="text-sqyid-accent">email@email.com</span>
                </p>
                <p className="text-xs font-body text-sqyid-secondary text-center mt-2">
                  Available Mon–Fri 8am–5pm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}