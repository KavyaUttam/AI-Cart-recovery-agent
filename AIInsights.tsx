import React from 'react';
import { CartData, GeneratedMessages } from '../types';
import { Brain, Lightbulb, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';

interface AIInsightsProps {
  cartData: CartData;
  messages: GeneratedMessages;
}

export default function AIInsights({ cartData, messages }: AIInsightsProps) {
  const generateInsights = () => {
    const insights = [];
    
    // Customer insights
    if (cartData.customer.type === 'vip') {
      insights.push({
        type: 'success',
        title: 'VIP Customer Detected',
        description: 'This customer has high lifetime value. Use exclusive language and premium offers.',
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      });
    }
    
    // Timing insights
    if (cartData.abandonmentHours >= 72) {
      insights.push({
        type: 'warning',
        title: 'Critical Recovery Window',
        description: 'Cart abandoned for 72+ hours. Use strong urgency and final offers to maximize recovery.',
        icon: AlertCircle,
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200'
      });
    } else if (cartData.abandonmentHours >= 24) {
      insights.push({
        type: 'info',
        title: 'Optimal Incentive Time',
        description: 'Perfect timing for discount offers. Customer is likely price-sensitive at this stage.',
        icon: Lightbulb,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200'
      });
    }
    
    // Cart value insights
    if (cartData.totalValue > 10000) {
      insights.push({
        type: 'success',
        title: 'High-Value Cart',
        description: 'Premium cart detected. Focus on quality, exclusivity, and personalized service.',
        icon: TrendingUp,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50',
        borderColor: 'border-purple-200'
      });
    }
    
    // Channel insights
    if (messages.bestChannel === 'whatsapp') {
      insights.push({
        type: 'info',
        title: 'WhatsApp Recommended',
        description: `AI predicts ${messages.aiConfidence}% success rate with WhatsApp for this customer profile.`,
        icon: Zap,
        color: 'text-emerald-600',
        bgColor: 'bg-emerald-50',
        borderColor: 'border-emerald-200'
      });
    }
    
    // Inventory insights
    if (cartData.inventoryLevel === 'low') {
      insights.push({
        type: 'warning',
        title: 'Low Stock Alert',
        description: 'Limited inventory creates natural urgency. Emphasize scarcity in messaging.',
        icon: AlertCircle,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200'
      });
    }
    
    return insights;
  };

  const insights = generateInsights();
  
  const getOptimizationScore = () => {
    let score = 70; // Base score
    
    if (cartData.customer.type === 'vip') score += 10;
    if (cartData.totalValue > 5000) score += 5;
    if (cartData.inventoryLevel === 'low') score += 5;
    if (messages.aiConfidence > 80) score += 10;
    
    return Math.min(score, 100);
  };

  const optimizationScore = getOptimizationScore();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Brain className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">AI Insights & Recommendations</h3>
      </div>

      {/* Optimization Score */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-gray-900">Campaign Optimization Score</span>
          <span className="text-2xl font-bold text-purple-600">{optimizationScore}/100</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000"
            style={{ width: `${optimizationScore}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {optimizationScore >= 90 ? 'Excellent optimization! This campaign is highly likely to succeed.' :
           optimizationScore >= 80 ? 'Good optimization with strong success potential.' :
           optimizationScore >= 70 ? 'Decent setup, but there\'s room for improvement.' :
           'Consider optimizing based on the insights below.'}
        </p>
      </div>

      {/* AI Insights */}
      <div className="space-y-4">
        {insights.map((insight, index) => {
          const IconComponent = insight.icon;
          return (
            <div 
              key={index}
              className={`p-4 rounded-lg border ${insight.bgColor} ${insight.borderColor}`}
            >
              <div className="flex items-start gap-3">
                <IconComponent className={`w-5 h-5 ${insight.color} mt-0.5`} />
                <div className="flex-1">
                  <h4 className={`font-semibold ${insight.color} mb-1`}>{insight.title}</h4>
                  <p className="text-sm text-gray-700">{insight.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Predictive Analytics */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Predictive Analytics</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{messages.email.predictedCTR}%</div>
            <div className="text-sm text-gray-600">Email CTR</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{messages.sms.predictedCTR}%</div>
            <div className="text-sm text-gray-600">SMS CTR</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">{messages.whatsapp.predictedCTR}%</div>
            <div className="text-sm text-gray-600">WhatsApp CTR</div>
          </div>
        </div>
      </div>

      {/* Smart Recommendations */}
      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <h4 className="font-medium text-indigo-900 mb-3">🎯 Smart Recommendations</h4>
        <ul className="space-y-2 text-sm text-indigo-800">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2"></span>
            <span>Send via {messages.bestChannel} for {messages.aiConfidence}% predicted success rate</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2"></span>
            <span>
              {cartData.abandonmentHours >= 72 ? 'Use final urgency tactics with time-limited offers' :
               cartData.abandonmentHours >= 24 ? 'Introduce incentives like discounts or free shipping' :
               'Keep tone friendly and helpful, avoid being pushy'}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2"></span>
            <span>
              {cartData.customer.type === 'vip' ? 'Emphasize exclusivity and premium service' :
               cartData.customer.type === 'returning' ? 'Reference past positive experiences' :
               'Focus on building trust and reducing purchase anxiety'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}