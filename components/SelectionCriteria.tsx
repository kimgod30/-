import React, { useState } from 'react';
import { ChevronDown, Info, Map, Target, BarChart } from './Icons';

const SelectionCriteria: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const criteria = [
        {
            icon: <Map className="w-6 h-6 text-blue-500" />,
            title: "기술 발전의 이정표: 클래식부터 최신 기술까지",
            description: "추천 시스템의 진화 과정을 한눈에 볼 수 있도록 구성했습니다. '협업 필터링'과 같은 고전적 기법에서 시작해, '행렬 분해'(Netflix Prize 우승)를 거쳐, '딥러닝'과 'GNN' 같은 현재 산업 표준 및 최신 연구 분야까지, 각 시대의 핵심적인 '생각의 전환'을 대표하는 알고리즘들을 포함했습니다."
        },
        {
            icon: <Target className="w-6 h-6 text-green-500" />,
            title: "실제 비즈니스 문제 해결 능력",
            description: "단순히 기술을 나열하는 것을 넘어, 실제 비즈니스 문제를 해결하는 능력에 따라 알고리즘을 선정했습니다. 예를 들어, '신규 아이템을 빠르게 노출'하고 싶다면 '밴딧 알고리즘'을, '사용자의 다음 행동을 예측'하는 것이 중요하다면 '시퀀스 모델'을 살펴보는 식입니다."
        },
        {
            icon: <BarChart className="w-6 h-6 text-purple-500" />,
            title: "체계적인 학습 경로와 현실적인 구현 가능성",
            description: "입문자가 통계적 유사도 개념만으로 시작할 수 있는 '콘텐츠 기반/협업 필터링'부터, 딥러닝 프레임워크와 대규모 데이터 처리가 필요한 '강화학습/시퀀스 모델'까지 명확한 난이도 스펙트럼을 제공합니다. 이를 통해 현재 보유한 기술 역량과 리소스에 맞춰 가장 현실적인 프로젝트를 선택할 수 있습니다."
        }
    ];

    return (
        <div className="bg-white rounded-lg border-2 border-gray-200 mb-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-gray-700 hover:bg-gray-50"
                aria-expanded={isOpen}
                aria-controls="selection-criteria-content"
            >
                <span className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-gray-500" />
                    이 가이드의 알고리즘 선정 기준이 궁금하신가요?
                </span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                 <div id="selection-criteria-content" className="p-4 border-t border-gray-200">
                     <p className="text-sm text-gray-600 mb-4">
                         이 도구에 포함된 알고리즘들은 다음과 같은 구체적인 기준에 따라 엄선되었습니다. 이를 통해 추천 시스템의 전체적인 그림을 체계적으로 이해할 수 있습니다.
                     </p>
                     <div className="space-y-4">
                         {criteria.map((item, index) => (
                             <div key={index} className="flex items-start gap-4">
                                 <div className="flex-shrink-0 mt-1">{item.icon}</div>
                                 <div>
                                     <h4 className="font-bold text-gray-800">{item.title}</h4>
                                     <p className="text-sm text-gray-600">{item.description}</p>
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>
            )}
        </div>
    );
};

export default SelectionCriteria;