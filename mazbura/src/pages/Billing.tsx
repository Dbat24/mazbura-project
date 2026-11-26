import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    description: 'Get started with Mazbura',
    features: [
      'Up to 5 meetings/month',
      'Basic transcription',
      'Meeting summaries',
      'Action item extraction',
      'Browser access',
    ],
    cta: 'Current Plan',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$29',
    period: '/month',
    description: 'For teams and professionals',
    features: [
      'Unlimited meetings',
      'Advanced transcription',
      'AI-powered summaries',
      'Custom action items',
      'Team collaboration',
      'Mobile app access',
      'Meeting analytics',
      'API access',
    ],
    cta: 'Upgrade Now',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'All Professional features',
      'Advanced security & compliance',
      'Custom integration support',
      'Dedicated account manager',
      'SLA guarantee',
      'On-premise deployment',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Billing() {
  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-2">Billing & Plans</h1>
          <p className="text-muted-foreground">
            Choose the perfect plan for your team
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`relative p-8 flex flex-col ${
                plan.highlighted ? 'ring-2 ring-primary md:scale-105' : ''
              }`}
            >
              {plan.highlighted && (
                <Badge className="absolute top-4 right-4">Most Popular</Badge>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className="w-full"
                variant={plan.highlighted ? 'default' : 'outline'}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                question: 'Can I change my plan anytime?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.',
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, debit cards, and digital payment methods through our secure payment processor.',
              },
              {
                question: 'Is there a free trial?',
                answer: 'Yes, all features are available in the Free plan. Upgrade to Professional for unlimited meetings.',
              },
              {
                question: 'Do you offer discounts for annual billing?',
                answer: 'Yes, annual plans include a 20% discount compared to monthly billing.',
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-bold text-foreground mb-2">{item.question}</h3>
                <p className="text-muted-foreground">{item.answer}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Current Plan Section */}
        <Card className="p-8 bg-muted">
          <h3 className="text-lg font-bold text-foreground mb-4">Your Current Plan</h3>
          <div className="space-y-3">
            <div>
              <p className="text-muted-foreground text-sm">Plan</p>
              <p className="text-foreground font-medium">Free</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Next Billing Date</p>
              <p className="text-foreground font-medium">N/A</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Meetings Used</p>
              <p className="text-foreground font-medium">2 of 5</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
