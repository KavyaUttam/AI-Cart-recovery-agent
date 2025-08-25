import React from 'react';
import { Analytics } from '../types';
import { TrendingUp, Target, DollarSign, Clock, Mail, MessageSquare, Phone, Activity } from 'lucide-react';

interface AdvancedAnalyticsProps {
  analytics: Analytics;
}

export default function AdvancedAnalytics({ analytics }: AdvancedAnalyticsProps) {
  const channels = [
    { name: 'Email', icon: Mail, data: analytics.channelPerformance.email, color: 'bg-blue-500' },
    { name: 'SMS', icon: MessageSquare, data: analytics.channelPerformance.sms, color: 'bg-green-500' },
    { name: 'WhatsApp', icon: Phone, data: analytics.channelPerformance.whatsapp, color: 'bg-emerald-500' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Activity className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Advanced Analytics</h3>
        <div className="ml-auto px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
          Live Data
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Recovery Rate</span>
          </div>
          <div className="text-2xl font-bold text-purple-900">{analytics.recoveryRate}%</div>
          <div className="text-xs text-purple-600">+2.3% vs last week</div>
        </div>

        <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">Avg Recovery</span>
          </div>
          <div className="text-2xl font-bold text-green-900">₹{analytics.avgRecoveryValue.toLocaleString()}</div>
          <div className="text-xs text-green-600">+₹340 vs last week</div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Campaigns</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">{analytics.totalCampaigns}</div>
          <div className="text-xs text-blue-600">This month</div>
        </div>

        <div className="p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-800">Best Time</span>
          </div>
          <div className="text-2xl font-bold text-orange-900">{analytics.bestPerformingTime}</div>
          <div className="text-xs text-orange-600">Peak performance</div>
        </div>
      </div>

      {/* Channel Performance */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Channel Performance</h4>
        <div className="space-y-3">
          {channels.map((channel) => {
            const IconComponent = channel.icon;
            return (
              <div key={channel.name} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 ${channel.color} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900">{channel.name}</span>
                    <span className="text-sm font-semibold text-gray-900">{channel.data.rate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 ${channel.color} rounded-full transition-all duration-500`}
                      style={{ width: `${channel.data.rate}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">₹{channel.data.revenue.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Revenue</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Recent Campaigns</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {analytics.recentCampaigns.map((campaign) => (
            <div key={campaign.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`w-2 h-2 rounded-full ${
                campaign.status === 'converted' ? 'bg-green-500' :
                campaign.status === 'clicked' ? 'bg-blue-500' :
                campaign.status === 'opened' ? 'bg-yellow-500' :
                'bg-gray-400'
              }`}></div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">{campaign.customer}</div>
                <div className="text-xs text-gray-600">₹{campaign.value.toLocaleString()} • {campaign.timestamp}</div>
              </div>
              <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                campaign.status === 'converted' ? 'bg-green-100 text-green-800' :
                campaign.status === 'clicked' ? 'bg-blue-100 text-blue-800' :
                campaign.status === 'opened' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {campaign.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}