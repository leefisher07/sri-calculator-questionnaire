import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { Card } from '@/components/ui/card';
import { MessageCircle, Mail, Github } from 'lucide-react';

export default function CustomerServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">客服支持</h1>
          <p className="text-pink-100 text-lg">我们随时为您提供帮助</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* 联系方式 */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">联系我们</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-pink-50 border border-pink-200">
              <div className="flex-shrink-0 w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">在线咨询</h3>
                <p className="text-sm text-gray-600">
                  工作时间：周一至周五 9:00-18:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-purple-50 border border-purple-200">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">邮件支持</h3>
                <p className="text-sm text-gray-600">support@sri-calculator.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
                <Github className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">技术支持</h3>
                <p className="text-sm text-gray-600">GitHub Issues</p>
              </div>
            </div>
          </div>
        </Card>

        {/* 常见问题 */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">常见问题</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Q: 测评结果准确吗？
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A: 本测评基于 SRI v3.1.5 科学模型，具有良好的信度和效度。但结果仅供参考，不作为临床诊断依据。建议在放松、诚实的状态下作答以获得更准确的结果。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Q: 数据安全吗？</h3>
              <p className="text-gray-600 leading-relaxed">
                A: 所有答题数据和结果都保存在您的浏览器本地，不会上传到服务器。我们充分尊重和保护您的隐私。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Q: 快速版和完整版有什么区别？
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A: 快速版包含 39 题，用时 8-12 分钟，适合快速了解；完整版包含 117 题，用时 20-30 分钟，提供更详细的分析和建议。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Q: 如果测评结果显示高压抑怎么办？
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A: 建议参考测评中提供的改善建议，并考虑寻求专业心理咨询师或性治疗师的帮助。专业支持能够帮助您更系统地处理相关困扰。
              </p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}
