'use client';

import { useState } from 'react';
import { DEFAULT_PHONE } from '@/lib/constants';

interface LeadFormProps {
  sourcePage?: string;
  compact?: boolean;
}

export default function LeadForm({ sourcePage = 'unknown', compact = false }: LeadFormProps) {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
      const res = await fetch(`${strapiUrl}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: { ...formData, sourcePage },
        }),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-xl font-semibold text-green-800 mb-2">Gửi thành công!</h3>
        <p className="text-green-600">Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm text-green-700 underline hover:text-green-900"
        >
          Gửi form khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${compact ? '' : 'max-w-lg mx-auto'}`}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Họ và tên <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none transition-all bg-white"
          placeholder="Nhập họ và tên"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Số điện thoại <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none transition-all bg-white"
          placeholder="Nhập số điện thoại"
        />
      </div>
      {!compact && (
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Nội dung tư vấn
          </label>
          <textarea
            id="message"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none transition-all bg-white resize-none"
            placeholder="Bạn muốn tư vấn về dịch vụ nào?"
          />
        </div>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#D4A843] text-white py-3.5 rounded-xl font-semibold text-lg hover:bg-[#C09538] transition-all duration-200 shadow-lg shadow-amber-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Đang gửi...
          </span>
        ) : (
          'Gửi yêu cầu tư vấn'
        )}
      </button>
      {status === 'error' && (
        <p className="text-red-500 text-sm text-center">
          Đã có lỗi xảy ra. Vui lòng thử lại hoặc gọi <a href={`tel:${DEFAULT_PHONE.replace(/\s/g, '')}`} className="underline font-medium">{DEFAULT_PHONE}</a>
        </p>
      )}
    </form>
  );
}
