import { CheckCircle, Users, Clock, Shield, Database, Settings, FileText, BarChart3, Search, Filter } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <style jsx>{`
        @keyframes sqyid-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .sqyid-fade-up { animation: sqyid-fade-up 0.7s ease-out forwards; opacity: 0; }
        .sqyid-fade-up.delay-1 { animation-delay: 0.1s; }
        .sqyid-fade-up.delay-2 { animation-delay: 0.25s; }
        .sqyid-fade-up.delay-3 { animation-delay: 0.4s; }
        .sqyid-fade-up.delay-4 { animation-delay: 0.55s; }

        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-container {
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-container:hover {
          animation-play-state: paused;
        }

        @keyframes expand-matrix {
          from { max-height: 120px; opacity: 0.8; }
          to { max-height: 400px; opacity: 1; }
        }
        .matrix-expand {
          transition: all var(--transition-base);
          overflow: hidden;
        }
        .matrix-expand:hover {
          animation: expand-matrix 0.4s ease-out forwards;
        }

        @keyframes counter-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .counter-animate {
          animation: counter-up 0.8s ease-out forwards;
        }

        .grid-lines {
          background-image: 
            linear-gradient(90deg, var(--color-border) 1px, transparent 1px),
            linear-gradient(var(--color-border) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.1;
        }

        @media (prefers-reduced-motion: reduce) {
          .sqyid-fade-up { animation: none; opacity: 1; }
          .marquee-container { animation: none; }
          .matrix-expand:hover { animation: none; }
          .counter-animate { animation: none; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative bg-sqyid-bg overflow-hidden">
        <div className="absolute inset-0 grid-lines"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="sqyid-fade-up">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-sqyid-surface-alt border border-sqyid-border text-sm font-body text-sqyid-secondary mb-6">
                  <CheckCircle className="w-4 h-4 mr-2 text-sqyid-accent" />
                  Enterprise Evaluation Platform
                </div>
              </div>
              
              <h1 className="sqyid-fade-up delay-1 font-display text-5xl lg:text-7xl font-bold text-sqyid-primary leading-none">
                TECHNICAL
                <br />
                EVALUATION
                <br />
                STREAMLINED
              </h1>
              
              <p className="sqyid-fade-up delay-2 font-body text-xl text-sqyid-secondary max-w-lg">
                Purpose-built for procurement teams and technical evaluators who need structured product narratives and integrated social proof to accelerate software assessment decisions.
              </p>
              
              <div className="sqyid-fade-up delay-3 flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-sqyid-cta text-sqyid-cta-text font-body font-semibold rounded-lg hover:shadow-[var(--shadow-glow)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]">
                  Request Demo
                </button>
                <button className="px-8 py-4 bg-sqyid-surface text-sqyid-primary font-body font-semibold rounded-lg border border-sqyid-border hover:bg-sqyid-surface-alt transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]">
                  Start Free Trial
                </button>
              </div>
            </div>
            
            <div className="sqyid-fade-up delay-4 relative">
              <div className="bg-sqyid-surface rounded-2xl p-6 shadow-[var(--shadow-elevated)] matrix-expand">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-lg text-sqyid-primary">EVALUATION MATRIX</h3>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-sqyid-accent" />
                    <span className="text-sm font-body text-sqyid-secondary">8 of 12 complete</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="grid grid-cols-4 gap-2 text-xs font-body text-sqyid-secondary uppercase tracking-wider">
                    <div>Criteria</div>
                    <div>Weight</div>
                    <div>Score</div>
                    <div>Status</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-2 items-center py-2 border-l-4 border-sqyid-accent bg-sqyid-surface-alt/50 px-3 rounded-r">
                      <span className="font-body text-sm text-sqyid-primary">API Integration</span>
                      <span className="font-body text-sm text-sqyid-secondary">High</span>
                      <span className="font-body text-sm text-sqyid-accent">9.2</span>
                      <CheckCircle className="w-4 h-4 text-sqyid-accent" />
                    </div>
                    
                    <div className="grid grid-cols-4 gap-2 items-center py-2 border-l-4 border-sqyid-accent bg-sqyid-surface-alt/50 px-3 rounded-r">
                      <span className="font-body text-sm text-sqyid-primary">Security Audit</span>
                      <span className="font-body text-sm text-sqyid-secondary">Critical</span>
                      <span className="font-body text-sm text-sqyid-accent">8.8</span>
                      <CheckCircle className="w-4 h-4 text-sqyid-accent" />
                    </div>
                    
                    <div className="grid grid-cols-4 gap-2 items-center py-2 border-l-4 border-sqyid-border bg-sqyid-surface-alt/30 px-3 rounded-r">
                      <span className="font-body text-sm text-sqyid-secondary">SLA Terms</span>
                      <span className="font-body text-sm text-sqyid-secondary">Medium</span>
                      <span className="font-body text-sm text-sqyid-secondary">—</span>
                      <Clock className="w-4 h-4 text-sqyid-secondary" />
                    </div>
                    
                    <div className="grid grid-cols-4 gap-2 items-center py-2 border-l-4 border-sqyid-border bg-sqyid-surface-alt/30 px-3 rounded-r">
                      <span className="font-body text-sm text-sqyid-secondary">Cost Analysis</span>
                      <span className="font-body text-sm text-sqyid-secondary">High</span>
                      <span className="font-body text-sm text-sqyid-secondary">—</span>
                      <Clock className="w-4 h-4 text-sqyid-secondary" />
                    </div>
                    
                    {/* Additional rows visible on hover */}
                    <div className="grid grid-cols-4 gap-2 items-center py-2 border-l-4 border-sqyid-border bg-sqyid-surface-alt/30 px-3 rounded-r">
                      <span className="font-body text-sm text-sqyid-secondary">Onboarding Process</span>
                      <span className="font-body text-sm text-sqyid-secondary">Medium</span>
                      <span className="font-body text-sm text-sqyid-secondary">—</span>
                      <Clock className="w-4 h-4 text-sqyid-secondary" />
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t border-sqyid-border">
                    <div className="flex justify-between items-center">
                      <span className="font-body text-sm text-sqyid-secondary">Overall Progress</span>
                      <span className="font-display text-sm text-sqyid-accent">67%</span>
                    </div>
                    <div className="mt-2 h-2 bg-sqyid-surface-alt rounded-full overflow-hidden">
                      <div className="h-full bg-sqyid-accent rounded-full" style={{ width: '67%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="relative py-8 bg-sqyid-surface border-y border-sqyid-border overflow-hidden">
        <div className="flex whitespace-nowrap">
          <div className="marquee-container flex items-center space-x-8">
            <span className="font-display text-2xl text-sqyid-secondary">FEATURE EVALUATION</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">SECURITY ASSESSMENT</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">API INTEGRATION</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">COST ANALYSIS</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">VENDOR COMPARISON</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">COMPLIANCE CHECK</span>
            <span className="text-sqyid-border">✦</span>
            {/* Duplicate for seamless loop */}
            <span className="font-display text-2xl text-sqyid-secondary">FEATURE EVALUATION</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">SECURITY ASSESSMENT</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">API INTEGRATION</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">COST ANALYSIS</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">VENDOR COMPARISON</span>
            <span className="text-sqyid-border">✦</span>
            <span className="font-display text-2xl text-sqyid-secondary">COMPLIANCE CHECK</span>
            <span className="text-sqyid-border">✦</span>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-20 lg:py-32 bg-sqyid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-sqyid-primary mb-6">
              ENTERPRISE EVALUATION TOOLS
            </h2>
            <p className="font-body text-xl text-sqyid-secondary max-w-3xl mx-auto">
              Purpose-built components that mirror how procurement teams actually assess enterprise software
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 grid-rows-3">
            {/* Anchor cell - 2x2 */}
            <div className="md:col-span-2 md:row-span-2 bg-sqyid-surface-alt rounded-xl p-8 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <Database className="w-12 h-12 text-sqyid-accent mb-6" />
              <h3 className="font-display text-2xl text-sqyid-primary mb-4">EVALUATION MATRIX</h3>
              <p className="font-body text-sqyid-secondary mb-6">
                Expandable comparison tables with weighted criteria, progress tracking, and drill-down capabilities for technical specifications.
              </p>
              <div className="flex items-center text-sm font-body text-sqyid-accent">
                <CheckCircle className="w-4 h-4 mr-2" />
                Interactive comparison builder
              </div>
            </div>
            
            {/* Top right cell */}
            <div className="md:col-span-2 bg-sqyid-surface rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <BarChart3 className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-2">PROCUREMENT TIMELINE</h3>
              <p className="font-body text-sm text-sqyid-secondary">
                Stepper component showing evaluation phases with completion status
              </p>
            </div>
            
            {/* Middle left cell */}
            <div className="bg-sqyid-accent-light rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <FileText className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-2">TECH SPECS</h3>
              <p className="font-body text-sm text-sqyid-secondary">
                Hover-reveal specification cards
              </p>
            </div>
            
            {/* Middle center - tall cell */}
            <div className="md:row-span-2 bg-sqyid-surface rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <Settings className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-4">API ACCESS</h3>
              <p className="font-body text-sm text-sqyid-secondary mb-6">
                Full integration testing environment with documentation
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-body">
                  <span className="text-sqyid-secondary">REST API</span>
                  <span className="text-sqyid-accent">Active</span>
                </div>
                <div className="flex items-center justify-between text-xs font-body">
                  <span className="text-sqyid-secondary">GraphQL</span>
                  <span className="text-sqyid-accent">Active</span>
                </div>
                <div className="flex items-center justify-between text-xs font-body">
                  <span className="text-sqyid-secondary">Webhooks</span>
                  <span className="text-sqyid-secondary">Testing</span>
                </div>
              </div>
            </div>
            
            {/* Middle right cell */}
            <div className="bg-sqyid-surface-alt rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <Shield className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-2">SECURITY AUDIT</h3>
              <p className="font-body text-sm text-sqyid-secondary">
                Compliance verification and risk assessment
              </p>
            </div>
            
            {/* Bottom left cell */}
            <div className="bg-sqyid-surface rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <Search className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-2">DEMO REQUEST</h3>
              <p className="font-body text-sm text-sqyid-secondary">
                Structured evaluation sessions
              </p>
            </div>
            
            {/* Bottom right cell */}
            <div className="bg-sqyid-surface-alt rounded-xl p-6 shadow-[var(--shadow-card)] border-l-4 border-sqyid-accent hover:shadow-[var(--shadow-elevated)] transition-shadow duration-200">
              <Users className="w-8 h-8 text-sqyid-accent mb-4" />
              <h3 className="font-display text-lg text-sqyid-primary mb-2">TEAM ACCESS</h3>
              <p className="font-body text-sm text-sqyid-secondary">
                Multi-stakeholder evaluation workspace
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-16 bg-sqyid-surface border-y border-sqyid-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center counter-animate">
              <div className="font-display text-5xl lg:text-6xl text-sqyid-accent mb-2">67%</div>
              <div className="font-body text-lg text-sqyid-primary mb-2">Faster Evaluation</div>
              <div className="font-body text-sm text-sqyid-secondary">Average time reduction in technical assessment cycles</div>
            </div>
            
            <div className="text-center counter-animate">
              <div className="font-display text-5xl lg:text-6xl text-sqyid-accent mb-2">24H</div>
              <div className="font-body text-lg text-sqyid-primary mb-2">Demo Response</div>
              <div className="font-body text-sm text-sqyid-secondary">Average response time for qualified demo requests</div>
            </div>
            
            <div className="text-center counter-animate">
              <div className="font-display text-5xl lg:text-6xl text-sqyid-accent mb-2">12</div>
              <div className="font-body text-lg text-sqyid-primary mb-2">Criteria Categories</div>
              <div className="font-body text-sm text-sqyid-secondary">Standard evaluation framework components</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Editorial Split */}
      <section className="py-20 lg:py-32 bg-sqyid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-[3fr_2fr] gap-16 items-start">
            <div className="space-y-8">
              <div className="text-8xl lg:text-9xl font-display text-sqyid-primary opacity-10 leading-none mb-8">2026</div>
              <blockquote className="font-display text-3xl lg:text-4xl text-sqyid-primary italic leading-tight">
                "Enterprise software evaluation shouldn't require spreadsheet archaeology and endless vendor calls. Technical teams need structured narratives, verifiable proof points, and efficient comparison workflows."
              </blockquote>
              <div className="space-y-4">
                <p className="font-body text-sqyid-secondary">
                  SQYID emerged from procurement teams who were frustrated by scattered evaluation processes. We built the platform that technical evaluators actually need: structured product narratives with integrated social proof.
                </p>
                <p className="font-body text-sqyid-secondary">
                  Every feature mirrors real procurement workflows. The comparison matrices expand like technical specification sheets. The evaluation checklists track progress like project management tools. The social proof integrates directly into decision workflows instead of living in separate testimonial carousels.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-sqyid-border hidden md:block"></div>
              <div className="md:pl-8 space-y-6">
                <h3 className="font-display text-xl text-sqyid-primary">BUILT FOR EVALUATORS</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-body font-semibold text-sqyid-primary">Technical Assessment</div>
                      <div className="font-body text-sm text-sqyid-secondary">API testing, security audits, integration verification</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-body font-semibold text-sqyid-primary">Procurement Workflow</div>
                      <div className="font-body text-sm text-sqyid-secondary">Timeline tracking, stakeholder coordination, decision documentation</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-sqyid-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-body font-semibold text-sqyid-primary">Vendor Comparison</div>
                      <div className="font-body text-sm text-sqyid-secondary">Side-by-side feature matrices, weighted scoring, compliance tracking</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-sqyid-border">
                  <div className="font-body text-sm text-sqyid-secondary mb-2">Contact our evaluation team</div>
                  <div className="font-body text-sqyid-primary">email@email.com</div>
                  <div className="font-body text-sqyid-primary">123-123-1234</div>
                  <div className="font-body text-sqyid-secondary text-sm mt-1">Mon–Fri 8am–5pm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Split */}
      <section className="py-20 lg:py-32 bg-sqyid-surface-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-sqyid-primary">
                START YOUR
                <br />
                TECHNICAL EVALUATION
              </h2>
              <p className="font-body text-xl text-sqyid-secondary">
                Request a structured demo that mirrors your actual procurement workflow. See the evaluation matrix, timeline stepper, and comparison tools in action.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex items-center text-sm font-body text-sqyid-secondary">
                  <Clock className="w-4 h-4 mr-2 text-sqyid-accent" />
                  24-hour demo response
                </div>
                <div className="flex items-center text-sm font-body text-sqyid-secondary">
                  <Shield className="w-4 h-4 mr-2 text-sqyid-accent" />
                  Security audit included
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-8 top-0 bottom-0 w-px bg-sqyid-border transform -skew-x-12 hidden lg:block"></div>
              <div className="bg-sqyid-surface rounded-2xl p-8 shadow-[var(--shadow-elevated)] border border-sqyid-border">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="company" className="block font-body text-sm font-semibold text-sqyid-primary mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      className="w-full px-4 py-3 bg-sqyid-bg border border-sqyid-border rounded-lg font-body text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent"
                      placeholder="Enterprise Corp"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block font-body text-sm font-semibold text-sqyid-primary mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 bg-sqyid-bg border border-sqyid-border rounded-lg font-body text-sqyid-primary placeholder-sqyid-secondary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent"
                      placeholder="evaluator@company.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="role" className="block font-body text-sm font-semibold text-sqyid-primary mb-2">
                      Evaluation Role
                    </label>
                    <select
                      id="role"
                      className="w-full px-4 py-3 bg-sqyid-bg border border-sqyid-border rounded-lg font-body text-sqyid-primary focus:border-sqyid-accent focus:outline-none focus:ring-1 focus:ring-sqyid-accent"
                    >
                      <option>Technical Evaluator</option>
                      <option>Procurement Manager</option>
                      <option>Economic Buyer</option>
                      <option>IT Director</option>
                    </select>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-sqyid-cta text-sqyid-cta-text font-body font-semibold rounded-lg hover:shadow-[var(--shadow-glow)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]"
                  >
                    Request Technical Demo
                  </button>
                </form>
                
                <div className="mt-6 pt-6 border-t border-sqyid-border text-center">
                  <p className="font-body text-sm text-sqyid-secondary mb-2">
                    Or contact our evaluation team directly
                  </p>
                  <p className="font-body text-sm text-sqyid-primary">email@email.com • 123-123-1234</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}