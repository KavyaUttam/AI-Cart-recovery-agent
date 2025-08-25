import React from 'react';
import { Customer } from '../types';
import { User, Mail, Phone, Crown, RotateCcw, Sparkles } from 'lucide-react';

interface CustomerFormProps {
  customer: Customer;
  onCustomerChange: (customer: Customer) => void;
}

export default function CustomerForm({ customer, onCustomerChange }: CustomerFormProps) {
  const customerTypes = [
    { value: 'new', label: 'New Customer', icon: Sparkles, color: 'text-green-500' },
    { value: 'returning', label: 'Returning Customer', icon: RotateCcw, color: 'text-blue-500' },
    { value: 'vip', label: 'VIP Customer', icon: Crown, color: 'text-purple-500' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <User className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Customer Information</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Customer Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={customer.name}
              onChange={(e) => onCustomerChange({ ...customer, name: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Enter customer name"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="email"
              value={customer.email}
              onChange={(e) => onCustomerChange({ ...customer, email: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="customer@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="tel"
              value={customer.phone || ''}
              onChange={(e) => onCustomerChange({ ...customer, phone: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="+1 234 567 8900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Customer Type *
          </label>
          <div className="space-y-2">
            {customerTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <label
                  key={type.value}
                  className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50 ${
                    customer.type === type.value 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="customerType"
                    value={type.value}
                    checked={customer.type === type.value}
                    onChange={(e) => onCustomerChange({ ...customer, type: e.target.value as Customer['type'] })}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                  />
                  <IconComponent className={`w-4 h-4 ${type.color}`} />
                  <span className="font-medium text-gray-900">{type.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}