// app/auth/callback/page.tsx
"use client"
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const AlipayCallbackPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [message, setMessage] = useState('正在处理登录信息...');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const authCode = searchParams.get('auth_code');
        const state = searchParams.get('state');

        if (!authCode) {
          throw new Error('缺少授权码');
        }

        // 验证state参数防止CSRF攻击（应与之前发送的state匹配）

        // 调用后端API完成登录流程
        const response = await fetch('/api/auth/alipay-callback', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ authCode, state })
        });

        const data = await response.json();

        if (data.success) {
          // 登录成功，存储token并跳转到首页
          setStatus('success');
          setMessage('登录成功，正在跳转...');
          localStorage.setItem('authToken', data.token);

          // 延迟跳转以显示成功状态
          setTimeout(() => {
            router.push('/dashboard');
          }, 1500);
        } else {
          throw new Error(data.message || '登录失败');
        }
      } catch (error) {
        console.error('登录失败:', error);
        setStatus('error');
        setMessage('登录失败，请重新尝试');

        // 3秒后自动跳转回登录页
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    };

    handleCallback();
  }, [router, searchParams]);

  const renderIcon = () => {
    switch (status) {
      case 'processing':
        return (
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-700/30 to-blue-700/30 mb-6">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
          </div>
        );
      case 'success':
        return (
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-700/30 to-emerald-700/30 mb-6">
            <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
      case 'error':
        return (
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-700/30 to-orange-700/30 mb-6">
            <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        );
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'processing': return 'text-cyan-400';
      case 'success': return 'text-green-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-300';
    }
  };

  return (
    <div className="min-h-screen  flex items-center justify-center p-4 -mt-6">
      <div className="max-w-md w-full text-center">
        <div className="backdrop-blur-lg bg-gray-800/30 rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                <path d="M12 6c-3.308 0-6 2.692-6 6s2.692 6 6 6 6-2.692 6-6-2.692-6-6-6zm0 10c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4z"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
            </div>
          </div>

          {renderIcon()}

          <h1 className="text-2xl font-bold text-white mb-2">
            {status === 'processing' && '处理中'}
            {status === 'success' && '登录成功'}
            {status === 'error' && '登录失败'}
          </h1>

          <p className={`text-lg ${getStatusColor()} mb-6`}>
            {message}
          </p>

          <div className="mt-8 pt-6 border-t border-gray-700/50">
            <p className="text-gray-500 text-sm">
              {status === 'processing' && '请稍候，我们正在验证您的身份'}
              {status === 'success' && '即将为您跳转到仪表板'}
              {status === 'error' && '页面将在3秒后自动跳转'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlipayCallbackPage;
