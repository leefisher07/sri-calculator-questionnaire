import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { Card } from '@/components/ui/card';
import { Brain, Layers, EyeOff, Scale, Lock, Heart } from 'lucide-react';

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">科学依据</h1>
          <p className="text-pink-100 text-lg">
            基于 Sexual Repression Index (SRI) v3.1.5 模型
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* 模型简介 */}
        <Card className="p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">SRI 模型介绍</h2>
              <p className="text-gray-600">Sexual Repression Index v3.1.5</p>
            </div>
          </div>

          <div className="space-y-4 text-gray-700">
            <p className="leading-relaxed">
              Sexual Repression Index (SRI) 是一个多维度的心理评估模型，旨在科学测量个体在性相关话题、行为和体验方面的压抑程度。该模型基于现代性学和心理学研究，综合考虑了文化、社会、教育和个人经历等多重因素。
            </p>
            <p className="leading-relaxed">
              SRI v3.1.5 是该模型的最新版本，经过多次迭代和验证，具有良好的信度和效度。模型采用李克特五点量表，通过标准化计分流程，为用户提供客观、可靠的评估结果。
            </p>
          </div>
        </Card>

        {/* 四大维度 */}
        <Card className="p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Layers className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">四大核心维度</h2>
              <p className="text-gray-600">全面评估性健康状态</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* 羞耻感 */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100/50 border border-pink-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
                  <EyeOff className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">羞耻感 (Shame)</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                对性话题、性行为及相关内容的羞耻和尴尬程度。这一维度反映了个体对性作为生活自然部分的接纳程度，以及是否因早期教育、文化背景或负面经历而对性持有羞耻态度。
              </p>
              <div className="text-sm text-gray-600">
                <p className="font-medium mb-1">相关因素：</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>早期性教育方式</li>
                  <li>文化和宗教背景</li>
                  <li>社会性别角色期待</li>
                  <li>负面经历或创伤</li>
                </ul>
              </div>
            </div>

            {/* 内疚冲突 */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100/50 border border-purple-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">内疚冲突 (Guilt)</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                性相关想法、欲望或行为带来的内疚感和道德冲突。这一维度衡量个人欲望与内化的道德标准之间的矛盾程度，反映了道德自责和价值观冲突的强度。
              </p>
              <div className="text-sm text-gray-600">
                <p className="font-medium mb-1">相关因素：</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>道德和价值观体系</li>
                  <li>宗教信仰影响</li>
                  <li>传统观念内化</li>
                  <li>双重标准认知</li>
                </ul>
              </div>
            </div>

            {/* 自我抑制 */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-rose-50 to-rose-100/50 border border-rose-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-rose-500 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">自我抑制 (Inhibition)</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                在性表达、情感交流和亲密关系中的自我限制程度。这一维度评估个体在关系中表达真实感受和需求的能力，以及是否存在过度的自我监控和行为抑制。
              </p>
              <div className="text-sm text-gray-600">
                <p className="font-medium mb-1">相关因素：</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>沟通能力和技巧</li>
                  <li>安全感和信任度</li>
                  <li>自我价值感</li>
                  <li>控制欲和完美主义</li>
                </ul>
              </div>
            </div>

            {/* 活力接纳 */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-red-50 to-red-100/50 border border-red-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  活力接纳 (Excitation) - 反向维度
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                对性愉悦、亲密体验和身体感受的开放接纳度。这是一个反向维度（高分表示高接纳、低压抑），评估个体是否能够自然享受亲密关系带来的愉悦，以及对身体感受的积极态度。
              </p>
              <div className="text-sm text-gray-600">
                <p className="font-medium mb-1">相关因素：</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>身体觉察能力</li>
                  <li>正念和当下体验</li>
                  <li>身心连接状态</li>
                  <li>对愉悦的接纳态度</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* 测评优势 */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">测评优势</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: '多维度评估',
                description: '四大维度全面覆盖，避免单一视角的局限性',
              },
              {
                title: '标准化流程',
                description: '采用李克特量表和标准化计分，确保结果可靠性',
              },
              {
                title: '个性化解读',
                description: '基于得分提供针对性的解读和改善建议',
              },
              {
                title: '隐私保护',
                description: '所有数据本地存储，充分保障用户隐私安全',
              },
            ].map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* 免责声明 */}
        <Card className="p-8 bg-amber-50 border-amber-200">
          <h2 className="text-xl font-semibold text-amber-900 mb-4">重要声明</h2>
          <ul className="space-y-2 text-sm text-amber-800">
            <li className="flex gap-2">
              <span className="flex-shrink-0">•</span>
              <span>本测评工具仅用于自我认知和参考，不作为临床诊断依据</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">•</span>
              <span>测评结果可能受到当时情绪、环境等因素影响</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">•</span>
              <span>如结果显示高压抑或存在心理困扰，建议寻求专业心理咨询</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">•</span>
              <span>请在诚实、放松的状态下作答，以获得更准确的结果</span>
            </li>
          </ul>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}
