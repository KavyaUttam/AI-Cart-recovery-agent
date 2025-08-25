import React, { useState, useEffect } from 'react';
import { CartData, Customer, Product, GeneratedMessages, ABTestVariant, Analytics } from './types';
import { AdvancedAIEngine } from './utils/aiEngine';
import CustomerForm from './components/CustomerForm';
import ProductForm from './components/ProductForm';
import AbandonmentSettings from './components/AbandonmentSettings';
import EnhancedMessagePreview from './components/EnhancedMessagePreview';
import AdvancedAnalytics from './components/AdvancedAnalytics';
import ABTestingPanel from './components/ABTestingPanel';
import AIInsights from './components/AIInsights';
import { ShoppingCart, Sparkles, BarChart3, Brain, TestTube, Zap, Award, TrendingUp } from 'lucide-react';

function App() {
  const [customer, setCustomer] = useState<Customer>({
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    type: 'returning',
    location: 'Mumbai, India',
    timezone: 'IST',
    purchaseHistory: 3,
    avgOrderValue: 3500,
    lastPurchase: 'Wireless Headphones',
    preferredChannel: 'whatsapp'
  });

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Wireless Earbuds Pro',
      variant: 'Midnight Blue',
      price: 2499,
      category: 'Electronics',
      brand: 'TechSound',
      popularity: 85
    }
  ]);

  const [abandonmentHours, setAbandonmentHours] = useState(24);
  const [currency, setCurrency] = useState('₹');
  const [messages, setMessages] = useState<GeneratedMessages | null>(null);
  const [activeView, setActiveView] = useState<'generator' | 'analytics' | 'testing' | 'insights'>('generator');
  
  // A/B Testing State
  const [abVariants, setAbVariants] = useState<ABTestVariant[]>([
    {
      id: '1',
      name: 'Urgent Tone',
      template: {
        subject: '⏰ URGENT: Your cart expires in 6 hours!',
        body: 'Don\'t miss out! Your items are about to be released to other customers.',
        cta: 'Secure My Items Now!',
        channel: 'email',
        sentiment: 'urgent',
        personalizations: [],
        predictedCTR: 28,
        predictedConversion: 15
      },
      performance: {
        sent: 1250,
        opened: 350,
        clicked: 89,
        converted: 23,
        revenue: 45600
      }
    },
    {
      id: '2',
      name: 'Friendly Reminder',
      template: {
        subject: 'Hey! You left something behind 😊',
        body: 'Just a friendly reminder about the items in your cart. No rush!',
        cta: 'Complete My Order',
        channel: 'email',
        sentiment: 'friendly',
        personalizations: [],
        predictedCTR: 22,
        predictedConversion: 18
      },
      performance: {
        sent: 1180,
        opened: 295,
        clicked: 78,
        converted: 28,
        revenue: 52400
      }
    }
  ]);

  // Analytics State
  const [analytics] = useState<Analytics>({
    totalCampaigns: 1847,
    recoveryRate: 23.4,
    avgRecoveryValue: 2850,
    bestPerformingTime: '2-4 PM',
    channelPerformance: {
      email: { rate: 18.5, revenue: 125000 },
      sms: { rate: 31.2, revenue: 89000 },
      whatsapp: { rate: 28.7, revenue: 156000 }
    },
    recentCampaigns: [
      { id: '1', customer: 'Rahul Patel', value: 4500, status: 'converted', timestamp: '2 min ago' },
      { id: '2', customer: 'Anita Singh', value: 1200, status: 'clicked', timestamp: '5 min ago' },
      { id: '3', customer: 'Vikram Kumar', value: 3200, status: 'opened', timestamp: '8 min ago' },
      { id: '4', customer: 'Sneha Reddy', value: 2800, status: 'sent', timestamp: '12 min ago' },
      { id: '5', customer: 'Arjun Mehta', value: 5600, status: 'converted', timestamp: '15 min ago' }
    ]
  });

  const aiEngine = new AdvancedAIEngine();

  const generateMessages = () => {
    if (!customer.name || products.length === 0) return;

    const cartData: CartData = {
      customer,
      products,
      totalValue: products.reduce((sum, p) => sum + p.price, 0),
      abandonmentHours,
      currency,
      seasonality: 'Winter Collection',
      competitorPricing: 'higher',
      inventoryLevel: abandonmentHours >= 72 ? 'low' : 'medium'
    };

    const generatedMessages = aiEngine.generateAdvancedMessages(cartData);
    setMessages(generatedMessages);
  };

  const handleCreateABVariant = (variant: Omit<ABTestVariant, 'id' | 'performance'>) => {
    const newVariant: ABTestVariant = {
      ...variant,
      id: Date.now().toString(),
      performance: {
        sent: 0,
        opened: 0,
        clicked: 0,
        converted: 0,
        revenue: 0
      }
    };
    setAbVariants(prev => [...prev, newVariant]);
  };

  // Generate messages when data changes
  useEffect(() => {
    generateMessages();
  }, [customer, products, abandonmentHours, currency]);

  const totalValue = products.reduce((sum, p) => sum + p.price, 0);

  const navigationItems = [
    { id: 'generator', label: 'Message Generator', icon: Sparkles, color: 'text-purple-600' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, color: 'text-blue-600' },
    { id: 'testing', label: 'A/B Testing', icon: TestTube, color: 'text-green-600' },
    { id: 'insights', label: 'AI Insights', icon: Brain, color: 'text-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AI Cart Recovery Agent</h1>
                <p className="text-sm text-gray-600">Advanced AI-powered cart recovery platform</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <TrendingUp className="w-4 h-4" />
                <span>Recovery Rate: {analytics.recoveryRate}%</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Award className="w-4 h-4" />
                <span>Revenue: ₹{analytics.channelPerformance.whatsapp.revenue.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-600">AI Powered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as any)}
                  className={`flex items-center gap-2 px-4 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeView === item.id
                      ? `border-purple-500 ${item.color}`
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Configuration */}
            <div className="space-y-6">
              <CustomerForm 
                customer={customer}
                onCustomerChange={setCustomer}
              />
              
              <ProductForm 
                products={products}
                onProductsChange={setProducts}
                currency={currency}
                onCurrencyChange={setCurrency}
              />
              
              <AbandonmentSettings 
                abandonmentHours={abandonmentHours}
                onAbandonmentHoursChange={setAbandonmentHours}
              />

              {/* Enhanced Quick Stats */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Overview</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{totalValue.toLocaleString()}</div>
                    <div className="text-sm text-purple-800">Cart Value ({currency})</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{abandonmentHours}h</div>
                    <div className="text-sm text-blue-800">Time Elapsed</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{products.length}</div>
                    <div className="text-sm text-orange-800">Items</div>
                  </div>
                  <div className="text-center p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{customer.type.toUpperCase()}</div>
                    <div className="text-sm text-green-800">Customer</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Message Preview */}
            <div className="space-y-6">
              {messages ? (
                <EnhancedMessagePreview messages={messages} />
              ) : (
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Generate Messages</h3>
                  <p className="text-gray-600">Fill in the customer and product details to generate personalized recovery messages.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AdvancedAnalytics analytics={analytics} />
            </div>
            <div className="space-y-6">
              {messages && (
                <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Campaign</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Customer:</span>
                      <span className="font-medium">{customer.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cart Value:</span>
                      <span className="font-medium">{currency}{totalValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Best Channel:</span>
                      <span className="font-medium capitalize">{messages.bestChannel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">AI Confidence:</span>
                      <span className="font-medium">{messages.aiConfidence}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'testing' && (
          <div className="space-y-8">
            <ABTestingPanel 
              variants={abVariants}
              onCreateVariant={handleCreateABVariant}
            />
          </div>
        )}

        {activeView === 'insights' && messages && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AIInsights 
                cartData={{
                  customer,
                  products,
                  totalValue,
                  abandonmentHours,
                  currency,
                  seasonality: 'Winter Collection',
                  competitorPricing: 'higher',
                  inventoryLevel: abandonmentHours >= 72 ? 'low' : 'medium'
                }}
                messages={messages}
              />
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-lg font-semibold mb-4">🚀 Pro Tips</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">1</div>
                    <div>Test different subject lines to improve open rates by up to 40%</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">2</div>
                    <div>WhatsApp messages have 3x higher engagement than email</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">3</div>
                    <div>VIP customers respond 60% better to exclusive language</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;