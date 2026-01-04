'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';

interface CodeVerificationProps {
  onVerified: () => void;
  onSkip?: () => void;
}

export function CodeVerification({ onVerified, onSkip }: CodeVerificationProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (!code.trim()) {
      setError('请输入验证码');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/verify-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: code.trim().toUpperCase() }),
      });

      const data = await response.json();

      if (data.success) {
        // 保存验证状态到 localStorage
        localStorage.setItem(
          'sri-verification',
          JSON.stringify({
            verifiedUntil: data.verifiedUntil,
            codeId: data.codeId,
          })
        );

        toast.success('验证成功！', {
          description: `剩余使用次数: ${data.remainingUses}`,
        });

        onVerified();
      } else {
        setError(data.error || '验证失败');
        toast.error(data.error || '验证失败');
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
      toast.error('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleVerify();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center px-4 py-8">
      <Card className="max-w-md w-full p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-pink-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">验证码验证</h2>
          <p className="text-gray-600">完整版测评需要验证码才能访问</p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
              验证码
            </label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={handleKeyDown}
              placeholder="请输入验证码"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-center text-lg font-mono tracking-wider uppercase"
              maxLength={20}
              disabled={loading}
            />
            {error && (
              <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                <XCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
          </div>

          <Button
            onClick={handleVerify}
            disabled={loading || !code.trim()}
            variant="gradient"
            size="lg"
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                验证中...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 mr-2" />
                验证并继续
              </>
            )}
          </Button>

          {onSkip && (
            <Button onClick={onSkip} variant="outline" size="lg" className="w-full">
              返回快速版测评
            </Button>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">如何获取验证码？</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• 完整版测评提供更深入的分析和个性化建议</li>
            <li>• 验证码可通过付费渠道获取</li>
            <li>• 一个验证码可使用多次（根据购买套餐）</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
