import React, { useState } from 'react';
import { Product } from '../types';
import { Package, Plus, Trash2, DollarSign } from 'lucide-react';

interface ProductFormProps {
  products: Product[];
  onProductsChange: (products: Product[]) => void;
  currency: string;
  onCurrencyChange: (currency: string) => void;
}

export default function ProductForm({ products, onProductsChange, currency, onCurrencyChange }: ProductFormProps) {
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    variant: '',
    price: 0
  });

  const addProduct = () => {
    if (!newProduct.name.trim() || newProduct.price <= 0) return;
    
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
      variant: newProduct.variant?.trim() || undefined
    };
    
    onProductsChange([...products, product]);
    setNewProduct({ name: '', variant: '', price: 0 });
  };

  const removeProduct = (id: string) => {
    onProductsChange(products.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    onProductsChange(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const currencies = ['₹', '$', '€', '£', '¥', 'C$', 'A$'];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <Package className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Cart Products</h3>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Currency
        </label>
        <select
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
          className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        >
          {currencies.map(curr => (
            <option key={curr} value={curr}>{curr}</option>
          ))}
        </select>
      </div>

      {/* Existing Products */}
      <div className="space-y-3 mb-6">
        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <input
                type="text"
                value={product.name}
                onChange={(e) => updateProduct(product.id, { name: e.target.value })}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="Product name"
              />
            </div>
            <div className="w-32">
              <input
                type="text"
                value={product.variant || ''}
                onChange={(e) => updateProduct(product.id, { variant: e.target.value })}
                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="Variant"
              />
            </div>
            <div className="w-24 relative">
              <DollarSign className="absolute left-2 top-1.5 w-3 h-3 text-gray-400" />
              <input
                type="number"
                value={product.price}
                onChange={(e) => updateProduct(product.id, { price: parseFloat(e.target.value) || 0 })}
                className="w-full pl-6 pr-2 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="0"
                min="0"
                step="0.01"
              />
            </div>
            <button
              onClick={() => removeProduct(product.id)}
              className="p-1.5 text-red-600 hover:bg-red-100 rounded transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Product */}
      <div className="border-t pt-6">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Add New Product</h4>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Product name"
            />
          </div>
          <div className="w-32">
            <input
              type="text"
              value={newProduct.variant}
              onChange={(e) => setNewProduct({ ...newProduct, variant: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Variant"
            />
          </div>
          <div className="w-24 relative">
            <DollarSign className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="number"
              value={newProduct.price || ''}
              onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
              className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="0"
              min="0"
              step="0.01"
            />
          </div>
          <button
            onClick={addProduct}
            disabled={!newProduct.name.trim() || newProduct.price <= 0}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {/* Cart Summary */}
      {products.length > 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-900">Cart Total:</span>
            <span className="text-xl font-bold text-purple-600">
              {currency}{products.reduce((sum, p) => sum + p.price, 0).toLocaleString()}
            </span>
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {products.length} item{products.length !== 1 ? 's' : ''} in cart
          </div>
        </div>
      )}
    </div>
  );
}