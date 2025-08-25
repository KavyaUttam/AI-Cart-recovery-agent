import React, { useState } from 'react';
import { GeneratedMessages } from '../types';
import { Mail, MessageSquare, Phone, Copy, Check } from 'lucide-react';

interface MessagePreviewProps {
  messages: GeneratedMessages;
}

export default function MessagePreview({ messages }: MessagePreviewProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'sms' | 'whatsapp'>('email');
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({});

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const tabs = [
    { id: 'email', label: 'Email', icon: Mail, color: 'text-blue-600' },
    { id: 'sms', label: 'SMS', icon: MessageSquare, color: 'text-green-600' },
    { id: 'whatsapp', label: 'WhatsApp', icon: Phone, color: 'text-emerald-600' }
  ];

  const currentMessage = messages[activeTab];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Generated Messages</h3>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 bg-gray-100 rounded-lg">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${activeTab === tab.id ? tab.color : 'text-gray-400'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Message Content */}
      <div className="space-y-4">
        {/* Email Subject (only for email) */}
        {activeTab === 'email' && currentMessage.subject && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Subject Line</label>
              <button
                onClick={() => copyToClipboard(currentMessage.subject!, 'subject')}
                className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-900 transition-colors"
              >
                {copiedStates.subject ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copiedStates.subject ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border">
              <p className="text-sm font-medium text-gray-900">{currentMessage.subject}</p>
            </div>
          </div>
        )}

        {/* Message Body */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Message Body</label>
            <button
              onClick={() => copyToClipboard(currentMessage.body, 'body')}
              className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-900 transition-colors"
            >
              {copiedStates.body ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedStates.body ? 'Copied!' : 'Copy'}
            </button>
          </div>
          
          <div className={`p-4 rounded-lg border ${
            activeTab === 'email' ? 'bg-blue-50 border-blue-200' :
            activeTab === 'sms' ? 'bg-green-50 border-green-200' :
            'bg-emerald-50 border-emerald-200'
          }`}>
            <div className="text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">
              {currentMessage.body}
            </div>
            
            {/* CTA Button Preview */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className={`px-6 py-2.5 rounded-lg font-semibold text-white transition-colors ${
                activeTab === 'email' ? 'bg-blue-600 hover:bg-blue-700' :
                activeTab === 'sms' ? 'bg-green-600 hover:bg-green-700' :
                'bg-emerald-600 hover:bg-emerald-700'
              }`}>
                {currentMessage.cta}
              </button>
            </div>
          </div>
        </div>

        {/* Full Message Copy */}
        <div className="pt-4 border-t">
          <button
            onClick={() => {
              const fullMessage = currentMessage.subject 
                ? `Subject: ${currentMessage.subject}\n\n${currentMessage.body}\n\nCTA: ${currentMessage.cta}`
                : `${currentMessage.body}\n\nCTA: ${currentMessage.cta}`;
              copyToClipboard(fullMessage, 'full');
            }}
            className="w-full px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
          >
            {copiedStates.full ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedStates.full ? 'Full Message Copied!' : 'Copy Full Message'}
          </button>
        </div>
      </div>

      {/* Message Stats */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Message Statistics</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Characters:</span>
            <span className="ml-2 font-medium">{currentMessage.body.length}</span>
          </div>
          <div>
            <span className="text-gray-600">Words:</span>
            <span className="ml-2 font-medium">{currentMessage.body.split(' ').length}</span>
          </div>
          {activeTab === 'sms' && (
            <div>
              <span className="text-gray-600">SMS Count:</span>
              <span className="ml-2 font-medium">{Math.ceil(currentMessage.body.length / 160)}</span>
            </div>
          )}
          <div>
            <span className="text-gray-600">Tone:</span>
            <span className="ml-2 font-medium capitalize">
              {currentMessage.body.includes('🔥') || currentMessage.body.includes('⏰') ? 'Urgent' :
               currentMessage.body.includes('🎁') || currentMessage.body.includes('🎯') ? 'Promotional' :
               'Friendly'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}