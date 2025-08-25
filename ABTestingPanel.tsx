import React, { useState } from 'react';
import { ABTestVariant } from '../types';
import { TestTube, TrendingUp, Users, DollarSign, Target, Play, Pause } from 'lucide-react';

interface ABTestingPanelProps {
  variants: ABTestVariant[];
  onCreateVariant: (variant: Omit<ABTestVariant, 'id' | 'performance'>) => void;
}

export default function ABTestingPanel({ variants, onCreateVariant }: ABTestingPanelProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newVariant, setNewVariant] = useState({
    name: '',
    subject: '',
    body: '',
    cta: ''
  });

  const handleCreateVariant = () => {
    if (!newVariant.name || !newVariant.body) return;
    
    onCreateVariant({
      name: newVariant.name,
      template: {
        subject: newVariant.subject,
        body: newVariant.body,
        cta: newVariant.cta || 'Complete Order',
        channel: 'email',
        sentiment: 'promotional',
        personalizations: [],
        predictedCTR: Math.round(Math.random() * 30 + 10),
        predictedConversion: Math.round(Math.random() * 20 + 5)
      }
    });
    
    setNewVariant({ name: '', subject: '', body: '', cta: '' });
    setIsCreating(false);
  };

  const calculateWinningVariant = () => {
    if (variants.length === 0) return null;
    return variants.reduce((winner, current) => {
      const winnerRate = (winner.performance.converted / winner.performance.sent) * 100;
      const currentRate = (current.performance.converted / current.performance.sent) * 100;
      return currentRate > winnerRate ? current : winner;
    });
  };

  const winningVariant = calculateWinningVariant();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TestTube className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">A/B Testing Lab</h3>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          New Test
        </button>
      </div>

      {/* Create New Variant Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Create A/B Test Variant</h4>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Variant Name</label>
                <input
                  type="text"
                  value={newVariant.name}
                  onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="e.g., Urgent Tone, Friendly Approach"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject Line</label>
                <input
                  type="text"
                  value={newVariant.subject}
                  onChange={(e) => setNewVariant({ ...newVariant, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Your cart is waiting..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message Body</label>
                <textarea
                  value={newVariant.body}
                  onChange={(e) => setNewVariant({ ...newVariant, body: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 h-32"
                  placeholder="Write your message variant here..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
                <input
                  type="text"
                  value={newVariant.cta}
                  onChange={(e) => setNewVariant({ ...newVariant, cta: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Complete My Order"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCreateVariant}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Create Variant
              </button>
              <button
                onClick={() => setIsCreating(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Winning Variant Highlight */}
      {winningVariant && (
        <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-green-900">Current Winner: {winningVariant.name}</span>
          </div>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-green-700">Conversion:</span>
              <span className="ml-2 font-bold text-green-900">
                {((winningVariant.performance.converted / winningVariant.performance.sent) * 100).toFixed(1)}%
              </span>
            </div>
            <div>
              <span className="text-green-700">Revenue:</span>
              <span className="ml-2 font-bold text-green-900">₹{winningVariant.performance.revenue.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-green-700">Sent:</span>
              <span className="ml-2 font-bold text-green-900">{winningVariant.performance.sent}</span>
            </div>
            <div>
              <span className="text-green-700">Clicked:</span>
              <span className="ml-2 font-bold text-green-900">{winningVariant.performance.clicked}</span>
            </div>
          </div>
        </div>
      )}

      {/* Variants List */}
      <div className="space-y-4">
        {variants.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <TestTube className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No A/B tests running yet</p>
            <p className="text-sm">Create your first variant to start testing!</p>
          </div>
        ) : (
          variants.map((variant) => {
            const conversionRate = variant.performance.sent > 0 
              ? (variant.performance.converted / variant.performance.sent) * 100 
              : 0;
            const clickRate = variant.performance.sent > 0 
              ? (variant.performance.clicked / variant.performance.sent) * 100 
              : 0;
            
            return (
              <div key={variant.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{variant.name}</h4>
                  <div className="flex items-center gap-2">
                    {variant === winningVariant && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                        Winner
                      </span>
                    )}
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Pause className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-500" />
                    <div>
                      <div className="text-sm font-medium">{variant.performance.sent}</div>
                      <div className="text-xs text-gray-600">Sent</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <div>
                      <div className="text-sm font-medium">{clickRate.toFixed(1)}%</div>
                      <div className="text-xs text-gray-600">Click Rate</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-500" />
                    <div>
                      <div className="text-sm font-medium">{conversionRate.toFixed(1)}%</div>
                      <div className="text-xs text-gray-600">Conversion</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-orange-500" />
                    <div>
                      <div className="text-sm font-medium">₹{variant.performance.revenue.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Revenue</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      conversionRate > 15 ? 'bg-green-500' :
                      conversionRate > 10 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}></div>
                    <div>
                      <div className="text-sm font-medium">
                        {conversionRate > 15 ? 'Excellent' :
                         conversionRate > 10 ? 'Good' :
                         'Needs Work'}
                      </div>
                      <div className="text-xs text-gray-600">Performance</div>
                    </div>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 bg-gray-50 rounded p-2">
                  <strong>Subject:</strong> {variant.template.subject || 'No subject'}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}