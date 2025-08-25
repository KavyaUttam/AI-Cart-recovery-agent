import React from 'react';
import { Clock, Zap, AlertTriangle } from 'lucide-react';

interface AbandonmentSettingsProps {
  abandonmentHours: number;
  onAbandonmentHoursChange: (hours: number) => void;
}

export default function AbandonmentSettings({ abandonmentHours, onAbandonmentHoursChange }: AbandonmentSettingsProps) {
  const presets = [
    { hours: 1, label: '1 Hour', description: 'Gentle reminder', icon: Clock, color: 'bg-blue-500' },
    { hours: 24, label: '24 Hours', description: 'Incentive offer', icon: Zap, color: 'bg-orange-500' },
    { hours: 72, label: '72 Hours', description: 'Final chance', icon: AlertTriangle, color: 'bg-red-500' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Abandonment Time</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {presets.map((preset) => {
          const IconComponent = preset.icon;
          return (
            <button
              key={preset.hours}
              onClick={() => onAbandonmentHoursChange(preset.hours)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                abandonmentHours === preset.hours
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-8 h-8 rounded-full ${preset.color} flex items-center justify-center`}>
                  <IconComponent className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-gray-900">{preset.label}</span>
              </div>
              <p className="text-sm text-gray-600">{preset.description}</p>
            </button>
          );
        })}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Hours
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={abandonmentHours}
            onChange={(e) => onAbandonmentHoursChange(parseInt(e.target.value) || 1)}
            className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            min="1"
            max="168"
          />
          <span className="text-sm text-gray-600">hours since abandonment</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Choose between 1-168 hours (1 week maximum)
        </p>
      </div>

      {/* Strategy Info */}
      <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-900 mb-2">Recovery Strategy:</h4>
        <div className="text-sm text-gray-600">
          {abandonmentHours <= 1 && "✨ Gentle reminder - friendly and non-pushy"}
          {abandonmentHours > 1 && abandonmentHours < 72 && "🎯 Incentive-based - discounts and urgency"}
          {abandonmentHours >= 72 && "🔥 Final push - strong urgency and last chance messaging"}
        </div>
      </div>
    </div>
  );
}