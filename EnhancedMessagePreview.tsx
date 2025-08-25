import React, { useState } from 'react';
import { GeneratedMessages } from '../types';
import { Mail, MessageSquare, Phone, Copy, Check, Smartphone, Monitor, Tablet, Eye, Edit3, Sparkles } from 'lucide-react';

interface EnhancedMessagePreviewProps {
  messages: GeneratedMessages;
  onMessageEdit?: (channel: 'email' | 'sms' | 'whatsapp', field: string, value: string) => void;
}

export default function EnhancedMessagePreview({ messages, onMessageEdit }: EnhancedMessagePreviewProps) {
  const [activeTab, setActiveTab] = useState<'email' | 'sms' | 'whatsapp'>('email');
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop' | 'tablet'>('mobile');
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({});
  const [editMode, setEditMode] = useState<{[key: string]: boolean}>({});

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const tabs = [
    { 
      id: 'email', 
      label: 'Email', 
      icon: Mail, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      recommended: messages.bestChannel === 'email'
    },
    { 
      id: 'sms', 
      label: 'SMS', 
      icon: MessageSquare, 
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      recommended: messages.bestChannel === 'sms'
    },
    { 
      id: 'whatsapp', 
      label: 'WhatsApp', 
      icon: Phone, 
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      recommended: messages.bestChannel === 'whatsapp'
    }
  ];

  const devices = [
    { id: 'mobile', icon: Smartphone, label: 'Mobile' },
    { id: 'tablet', icon: Tablet, label: 'Tablet' },
    { id: 'desktop', icon: Monitor, label: 'Desktop' }
  ];

  const currentMessage = messages[activeTab];
  const currentTab = tabs.find(tab => tab.id === activeTab)!;

  const getDeviceClass = () => {
    switch (previewDevice) {
      case 'mobile': return 'max-w-sm';
      case 'tablet': return 'max-w-md';
      case 'desktop': return 'max-w-2xl';
      default: return 'max-w-sm';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Message Preview</h3>
            {messages.aiConfidence && (
              <div className="flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                <Sparkles className="w-3 h-3" />
                {messages.aiConfidence}% AI Confidence
              </div>
            )}
          </div>
          
          {/* Device Selector */}
          <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
            {devices.map((device) => {
              const IconComponent = device.icon;
              return (
                <button
                  key={device.id}
                  onClick={() => setPreviewDevice(device.id as any)}
                  className={`p-2 rounded-md transition-all ${
                    previewDevice === device.id
                      ? 'bg-white shadow-sm text-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title={device.label}
                >
                  <IconComponent className="w-4 h-4" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Channel Tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md font-medium transition-all relative ${
                  activeTab === tab.id
                    ? 'bg-white shadow-sm text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${activeTab === tab.id ? tab.color : 'text-gray-400'}`} />
                {tab.label}
                {tab.recommended && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Content */}
      <div className="p-6">
        <div className={`mx-auto ${getDeviceClass()}`}>
          {/* Mock Device Frame */}
          <div className={`border-2 border-gray-300 rounded-xl overflow-hidden ${
            previewDevice === 'mobile' ? 'aspect-[9/16]' :
            previewDevice === 'tablet' ? 'aspect-[4/3]' :
            'aspect-[16/10]'
          }`}>
            {/* Device Header */}
            <div className="bg-gray-800 text-white p-2 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>{activeTab === 'email' ? 'Email App' : activeTab === 'sms' ? 'Messages' : 'WhatsApp'}</span>
              </div>
              <div className="text-gray-400">9:41 AM</div>
            </div>

            {/* Message Content */}
            <div className={`h-full p-4 overflow-y-auto ${currentTab.bgColor}`}>
              {/* Email Subject (only for email) */}
              {activeTab === 'email' && currentMessage.subject && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-gray-700">Subject Line</label>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditMode(prev => ({ ...prev, subject: !prev.subject }))}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => copyToClipboard(currentMessage.subject!, 'subject')}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        {copiedStates.subject ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                  
                  {editMode.subject ? (
                    <input
                      type="text"
                      value={currentMessage.subject}
                      onChange={(e) => onMessageEdit?.(activeTab, 'subject', e.target.value)}
                      className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                      onBlur={() => setEditMode(prev => ({ ...prev, subject: false }))}
                      autoFocus
                    />
                  ) : (
                    <div className="p-2 bg-white rounded border text-xs font-medium text-gray-900">
                      {currentMessage.subject}
                    </div>
                  )}
                </div>
              )}

              {/* Message Body */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-gray-700">Message</label>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditMode(prev => ({ ...prev, body: !prev.body }))}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => copyToClipboard(currentMessage.body, 'body')}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      {copiedStates.body ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
                
                {editMode.body ? (
                  <textarea
                    value={currentMessage.body}
                    onChange={(e) => onMessageEdit?.(activeTab, 'body', e.target.value)}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded h-32"
                    onBlur={() => setEditMode(prev => ({ ...prev, body: false }))}
                    autoFocus
                  />
                ) : (
                  <div className={`p-3 bg-white rounded-lg border ${currentTab.borderColor} text-xs leading-relaxed`}>
                    <div className="whitespace-pre-wrap text-gray-900">
                      {currentMessage.body}
                    </div>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <div className="mb-4">
                <button className={`w-full px-4 py-3 rounded-lg font-semibold text-white transition-colors text-sm ${
                  activeTab === 'email' ? 'bg-blue-600 hover:bg-blue-700' :
                  activeTab === 'sms' ? 'bg-green-600 hover:bg-green-700' :
                  'bg-emerald-600 hover:bg-emerald-700'
                }`}>
                  {currentMessage.cta}
                </button>
              </div>

              {/* Performance Predictions */}
              <div className="mt-4 p-2 bg-white bg-opacity-50 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Predicted Performance</div>
                <div className="flex justify-between text-xs">
                  <span>CTR: <strong>{currentMessage.predictedCTR}%</strong></span>
                  <span>Conversion: <strong>{currentMessage.predictedConversion}%</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message Analytics */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <div className="text-lg font-bold text-gray-900">{currentMessage.body.length}</div>
            <div className="text-xs text-gray-600">Characters</div>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <div className="text-lg font-bold text-gray-900">{currentMessage.body.split(' ').length}</div>
            <div className="text-xs text-gray-600">Words</div>
          </div>
          {activeTab === 'sms' && (
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-lg font-bold text-gray-900">{Math.ceil(currentMessage.body.length / 160)}</div>
              <div className="text-xs text-gray-600">SMS Parts</div>
            </div>
          )}
          <div className="p-3 bg-gray-50 rounded-lg text-center">
            <div className="text-lg font-bold text-gray-900 capitalize">{currentMessage.sentiment}</div>
            <div className="text-xs text-gray-600">Tone</div>
          </div>
        </div>

        {/* Copy All Button */}
        <div className="mt-6">
          <button
            onClick={() => {
              const fullMessage = currentMessage.subject 
                ? `Subject: ${currentMessage.subject}\n\n${currentMessage.body}\n\nCTA: ${currentMessage.cta}`
                : `${currentMessage.body}\n\nCTA: ${currentMessage.cta}`;
              copyToClipboard(fullMessage, 'full');
            }}
            className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 font-medium"
          >
            {copiedStates.full ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedStates.full ? 'Copied to Clipboard!' : 'Copy Complete Message'}
          </button>
        </div>
      </div>
    </div>
  );
}