
import React from 'react';
import { implementationGuides, algorithms, projectsByAlgorithm } from '../constants';
import { ArrowLeft, Code, Layers, ClipboardList, BookOpen, ChevronRight, Sparkles } from './Icons';

interface Step4ImplementationGuideProps {
    selectedAlgorithmKey: string;
    selectedProjectKey: string;
    onGoBack: () => void;
}

const Step4ImplementationGuide: React.FC<Step4ImplementationGuideProps> = ({ selectedAlgorithmKey, selectedProjectKey, onGoBack }) => {
    const guide = implementationGuides[selectedAlgorithmKey];
    const algo = algorithms[selectedAlgorithmKey];
    const project = Object.values(projectsByAlgorithm).flat().find(p => p.id === selectedProjectKey);

    if (!guide || !algo || !project) {
        return (
            <div>
                <p>가이드 정보를 찾을 수 없습니다. 이전 단계로 돌아가세요.</p>
                <button onClick={onGoBack} className="text-indigo-600">돌아가기</button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <button onClick={onGoBack} className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm mb-4 font-semibold">
                <ArrowLeft className="w-4 h-4" />
                데이터 확인으로 돌아가기
            </button>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
                    <Code className="w-5 h-5" />
                    4단계: 구현 및 평가 가이드
                </h3>
                <p className="text-sm text-purple-800">
                    프로젝트 <strong className="text-purple-900">{project.title}</strong>를 위한 구현 로드맵입니다.
                </p>
                 <p className="text-sm text-purple-800 mt-1">
                    알고리즘: <strong>{algo.name}</strong>
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                        추천 라이브러리 및 도구
                    </h4>
                    <div className="space-y-4">
                        {guide.recommendedLibraries.map((lib, idx) => (
                            <div key={idx} className="border rounded-md p-3 hover:shadow-md transition-shadow">
                                <a href={lib.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline flex items-center justify-between">
                                    {lib.name}
                                    <ChevronRight className="w-4 h-4" />
                                </a>
                                <p className="text-sm text-gray-600 mt-1">{lib.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Layers className="w-5 h-5 text-green-600" />
                        프로토타이핑 단계
                    </h4>
                    <ol className="space-y-2 text-sm list-decimal list-inside">
                        {guide.prototypingSteps.map((step, idx) => (
                            <li key={idx} className="text-gray-700">
                                <span className="font-semibold">Step {idx + 1}:</span> {step}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                <h4 className="font-bold text-purple-900 mb-4 flex items-center gap-2">
                    <ClipboardList className="w-5 h-5" />
                    핵심 성능 평가 지표
                </h4>
                <div className="space-y-4">
                    {guide.evaluationMetrics.map((metric, idx) => (
                        <div key={idx} className="border-l-4 border-purple-500 pl-4">
                            <h5 className="font-semibold text-gray-800">{metric.name}</h5>
                            <p className="text-sm text-gray-600 mt-1">{metric.description}</p>
                            <p className={`text-xs font-semibold mt-2 px-2 py-0.5 rounded-full inline-block ${
                                metric.idealValue === '높을수록 좋음' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                                {metric.idealValue}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4 border-2 border-green-300 text-center">
                <h4 className="font-bold text-green-900 mb-2 flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    이제 실전입니다!
                </h4>
                 <p className="text-sm text-green-800">
                    이제 위의 가이드를 바탕으로 첫 추천 모델 프로토타입을 만들어보세요. <br/>작게 시작하고, 빠르게 반복하며 성능을 개선해나가는 것이 중요합니다.
                </p>
            </div>
        </div>
    );
};

export default Step4ImplementationGuide;
