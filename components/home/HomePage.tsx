'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Clock, ChartColumn, Shield, Microscope, Users, Sparkles, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-24">
      {/* Hero Section */}
      <div className="text-center pt-8 px-4 pb-8">
        <div className="mb-8 flex items-center justify-center gap-4 md:gap-5 animate-fade-in">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg">
            <Users className="h-8 w-8 text-white" />
          </div>
          <div className="text-left">
            <p className="text-sm uppercase tracking-[0.3rem] text-pink-500 md:text-base">
              SRI Calculator
            </p>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              性压抑指数计算器
            </h1>
          </div>
        </div>

        {/* Badge */}
        <div className="inline-block mb-4 px-4 py-2 bg-pink-50 rounded-full animate-fade-in animate-delay-100">
          <div className="flex items-center gap-2 text-pink-600 text-sm font-medium">
            <Shield className="w-4 h-4" />
            <span>基于科学研究的心理测评工具</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold leading-snug text-gray-900 mb-4 md:text-3xl md:leading-tight animate-fade-in animate-delay-200">
          <span className="hidden md:inline">了解你的内心 从这里开始</span>
          <span className="block md:hidden">
            了解你的内心
            <br />
            从这里开始
          </span>
        </h2>

        <p className="text-base text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8 text-center md:text-lg animate-fade-in animate-delay-300">
          <span className="block">你的困惑，科学有答案</span>
          <span className="block">清晰洞察你的性健康全貌</span>
        </p>
      </div>

      {/* Feature Card */}
      <div className="max-w-4xl mx-auto px-4 mb-8">
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-100 animate-fade-in animate-delay-200">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
              <ChartColumn className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">智能适应性评估</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                系统根据您的基础信息动态调配题库。快速版覆盖四个核心维度共 39 题，完整版扩展至 117
                题，提供更细致的文案与建议。所有答题数据均保存在本地，确保隐私安全。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="max-w-4xl mx-auto px-4 mb-12 flex flex-col gap-4 sm:flex-row animate-fade-in animate-delay-300">
        <Link href="/tests/sri-quick" className="flex-1">
          <Button
            variant="gradient"
            size="xl"
            className="w-full group"
          >
            快速版测评
            <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
        <Link href="/tests/sri-full" className="flex-1">
          <Button
            variant="outline"
            size="xl"
            className="w-full border-2 border-gray-200 hover:border-pink-300 hover:bg-pink-50"
          >
            完整版测评
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { icon: Clock, value: '8-12', label: '分钟快测' },
          { icon: ChartColumn, value: '4', label: '核心维度' },
          { icon: Shield, value: '100%', label: '隐私保护' },
          { icon: Microscope, value: '117', label: '完整版题量' },
        ].map((stat, index) => (
          <Card
            key={index}
            className="p-6 text-center shadow-sm hover:shadow-md transition-shadow animate-fade-in"
            style={{ animationDelay: `${400 + index * 100}ms` }}
          >
            <stat.icon className="mx-auto mb-3 h-8 w-8 text-pink-500" />
            <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* How to Use Section */}
      <div className="max-w-4xl mx-auto px-4 mb-12">
        <section className="rounded-3xl border border-gray-200 bg-gray-50 p-8 shadow-sm sm:p-10">
          <div className="mb-8 text-center sm:text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-pink-500">
              三步获取您的专属报告
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-gray-900 sm:text-3xl">
              使用指南
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              简单三步，完成性压抑指数测评，立即掌握个人状态与改善方向。
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: FileText,
                title: '选择测评版本',
                description:
                  '快速版 39 题适合初步洞察，完整版 117 题提供深入分析，可依需求选择。',
              },
              {
                icon: Sparkles,
                title: '完成智能答题',
                description:
                  '系统依据基础信息与作答进度自适应调整题目，过程支持本地保存与续答。',
              },
              {
                icon: FileText,
                title: '查看个性化报告',
                description:
                  '报告涵盖四大核心维度解读、影响分析与改善建议，帮助你快速理解现状。',
              },
            ].map((step, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <step.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-dashed border-pink-200 bg-white/60 p-4 text-center text-sm text-gray-600 sm:text-base">
            准备好了吗？现在就选择快速版或完整版，启动你的专属评估旅程。
          </div>
        </section>
      </div>

      {/* Science Section */}
      <div className="max-w-4xl mx-auto px-4 mb-16">
        <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-pink-500">
            我们的科学模型
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-gray-900 sm:text-3xl">
            科学依据
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            基于 Sexual Repression Index (SRI) v3.1.5
            模型构建，确保评估路径可追溯、可信赖。
          </p>

          <div className="mt-8 flex justify-center sm:justify-start">
            <Link
              href="/science"
              className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-2 text-sm font-semibold text-pink-600 transition-colors hover:border-pink-300 hover:text-pink-700"
            >
              查看四大维度详解与学术引用
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
