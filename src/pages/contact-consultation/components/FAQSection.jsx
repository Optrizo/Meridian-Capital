import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 'minimums',
      question: 'What are your minimum investment requirements?',
      answer: `Our minimum investment requirement is $500,000 for comprehensive portfolio management services. However, we also offer consultation services for investors with smaller portfolios who are planning to reach our minimums within 12-24 months. We believe in building long-term relationships and are happy to discuss your specific situation during a consultation.`
    },
    {
      id: 'fees',
      question: 'How are your fees structured?',
      answer: `Our fee structure is transparent and competitive. We charge an annual management fee based on assets under management, typically ranging from 0.75% to 1.25% depending on portfolio size and complexity. There are no hidden fees, commissions, or transaction costs. We believe in aligning our interests with yours - we only succeed when you succeed.`
    },
    {
      id: 'consultation',
      question: 'What happens during the initial consultation?',
      answer: `Your initial consultation is a comprehensive 45-60 minute session where we discuss your financial goals, current portfolio, risk tolerance, and investment timeline. We'll review your existing investments, identify opportunities for improvement, and explain how our investment philosophy aligns with your objectives. There's no obligation and no cost for this initial meeting.`
    },
    {
      id: 'services',
      question: 'What services do you provide beyond investment management?',
      answer: `Beyond portfolio management, we offer comprehensive wealth planning services including tax strategy optimization, estate planning coordination, retirement planning, risk management, and family wealth transfer strategies. We work closely with your existing tax and legal advisors to ensure a coordinated approach to your financial well-being.`
    },
    {
      id: 'performance',
      question: 'How do you measure and report performance?',
      answer: `We provide detailed quarterly performance reports comparing your portfolio to relevant benchmarks and peer groups. You'll have 24/7 access to your portfolio through our secure client portal, with real-time performance data, holdings information, and market commentary. We believe in complete transparency in all our reporting.`
    },
    {
      id: 'philosophy',question: 'What is your investment philosophy?',
      answer: `Our investment philosophy centers on long-term wealth preservation and growth through diversified, risk-adjusted portfolios. We combine fundamental analysis with quantitative research to identify opportunities while managing downside risk. We believe in active management where it adds value and passive strategies where markets are efficient.`
    },
    {
      id: 'team',question: 'Who will manage my portfolio?',answer: `Each client is assigned a dedicated portfolio manager and client service team. Our portfolio managers are CFAs and CFPs with extensive experience in institutional investment management. You'll have direct access to your team and regular review meetings to discuss your portfolio and any changes in your financial situation.`
    },
    {
      id: 'security',
      question: 'How do you protect client assets and information?',
      answer: `Client assets are held at qualified custodians (Charles Schwab, Fidelity) and never commingled with firm assets. We employ bank-level security measures including multi-factor authentication, encrypted communications, and regular security audits. We're SEC registered and carry comprehensive insurance coverage for additional protection.`
    }
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const handleScheduleConsultation = () => {
    // Scroll to consultation scheduler
    const schedulerElement = document.querySelector('[data-tab="schedule"]');
    if (schedulerElement) {
      schedulerElement?.click();
      schedulerElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      // Fallback - scroll to top of page where tabs are
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDownloadGuide = () => {
    // Simulate download
    const downloadLink = document.createElement('a');
    downloadLink.href = '#'; // In real app, this would be actual file URL
    downloadLink.download = 'Meridian-Investment-Guide.pdf';
    downloadLink?.click();
    
    // Show confirmation
    alert('Investment Guide download started! Check your Downloads folder.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          Frequently Asked Questions
        </h3>
        <p className="text-muted-foreground">
          Common questions about our services and consultation process
        </p>
      </div>

      <div className="space-y-4">
        {faqs?.map((faq) => (
          <div
            key={faq?.id}
            className="bg-card rounded-xl border border-border brand-transition brand-hover-lift"
          >
            <button
              onClick={() => toggleFAQ(faq?.id)}
              className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-xl brand-transition hover:bg-surface/50"
            >
              <h4 className="font-medium text-foreground pr-4">
                {faq?.question}
              </h4>
              <Icon
                name={openFAQ === faq?.id ? 'ChevronUp' : 'ChevronDown'}
                size={20}
                className={`text-muted-foreground brand-transition ${
                  openFAQ === faq?.id ? 'text-primary' : ''
                }`}
              />
            </button>
            
            <div
              className={`overflow-hidden brand-transition ${
                openFAQ === faq?.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-4">
                <div className="pt-2 border-t border-border">
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {faq?.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/20">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="HelpCircle" size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-2">
              Still Have Questions?
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Our team is here to help. Schedule a consultation or contact us directly for personalized answers to your investment questions.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="default"
                size="sm"
                iconName="Calendar"
                iconPosition="left"
                onClick={handleScheduleConsultation}
                className="pulse-subtle"
              >
                Schedule Consultation
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                onClick={handleDownloadGuide}
              >
                Download Investment Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;