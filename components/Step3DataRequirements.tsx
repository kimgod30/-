
import React from 'react';
import { projectsByAlgorithm, dataRequirements } from '../constants';
import { ArrowLeft, Award, CheckCircle, Code, Database, Sparkles, TrendingUp, ChevronRight } from './Icons';

interface Step3DataRequirementsProps {
    selectedProjectKey: string;
    onGoBack: () => void;
    onGoNext: () => void;
}

const Step3DataRequirements: React.FC<Step3DataRequirementsProps> = ({ selectedProjectKey, onGoBack, onGoNext }) => {
    const dataReq = dataRequirements[selectedProjectKey];
    const projectInfo = Object.values(projectsByAlgorithm).flat().find(p => p.id === selectedProjectKey);

    if (!dataReq || !projectInfo) {
        return (
             <div>
                <p>프로젝트 데이터를 찾을 수 없습니다. 이전 단계로 돌아가세요.</p>
                <button onClick={onGoBack} className="text-indigo-600">돌아가기</button>
            </div>
        );
    }
    
    return (
        <div className="space-y-6">
            <button onClick={onGoBack} className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm mb-4 font-semibold">
                <ArrowLeft className="w-4 h-4" />
                프로젝트 선택으로 돌아가기
            </button>

            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg border border-green-200">
                <h3 className="font-bold text-green-900 flex items-center gap-2 mb-2">
                    <Database className="w-5 h-5" />
                    3단계: 필요한 데이터 확인
                </h3>
                <p className="text-sm text-green-800 mb-2">
                    프로젝트: <strong>{projectInfo.title}</strong>
                </p>
                <p className="text-sm text-green-800">
                    이 프로젝트를 시작하기 위해 필요한 데이터 목록입니다.
                </p>
            </div>

            <div className="bg-white rounded-lg p-4 border-2 border-purple-300">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    프로젝트 요약
                </h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                        <p className="text-gray-600 mb-1">난이도</p>
                        <p className="font-semibold text-gray-900">{projectInfo.difficulty}</p>
                    </div>
                    <div>
                        <p className="text-gray-600 mb-1">예상 기간</p>
                        <p className="font-semibold text-gray-900">{projectInfo.timeline}</p>
                    </div>
                    <div>
                        <p className="text-gray-600 mb-1">기대 효과</p>
                        <p className="font-semibold text-green-600">{projectInfo.impact}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-red-200">
                <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    필수 데이터 (반드시 확보 필요)
                </h4>
                <div className="space-y-4">
                    {dataReq.essential.map((data, idx) => (
                        <div key={idx} className="border-l-4 border-red-500 pl-4 py-2 bg-red-50/50 rounded-r-md">
                            <h5 className="font-semibold text-gray-900 mb-2">{idx + 1}. {data.name}</h5>
                            <div className="text-sm space-y-1">
                                <p className="text-gray-700"><span className="font-semibold">형식:</span> {data.format}</p>
                                <p className="text-gray-700"><span className="font-semibold">예시:</span> <code className="ml-2 px-2 py-1 bg-gray-100 rounded text-xs text-gray-800">{data.example}</code></p>
                                <p className="text-red-700 font-semibold"><span className="font-semibold">최소 규모:</span> {data.minSize}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {dataReq.optional.length > 0 && (
                <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        선택 데이터 (있으면 좋음)
                    </h4>
                    <div className="space-y-4">
                        {dataReq.optional.map((data, idx) => (
                            <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50/50 rounded-r-md">
                                <h5 className="font-semibold text-gray-900 mb-2">{data.name}</h5>
                                <div className="text-sm space-y-1">
                                    <p className="text-gray-700"><span className="font-semibold">형식:</span> {data.format}</p>
                                    {data.example && <p className="text-gray-700"><span className="font-semibold">예시:</span> <code className="ml-2 px-2 py-1 bg-gray-100 rounded text-xs text-gray-800">{data.example}</code></p>}
                                    <p className="text-blue-700 font-semibold">💡 {data.benefit}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg p-4 border border-green-200">
                <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    데이터 전처리 체크리스트
                </h4>
                <ul className="space-y-2 text-sm">
                    {dataReq.preparation.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{step}</span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="mt-6 text-center">
                <button
                    onClick={onGoNext}
                    className="bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-transform transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
                >
                    <Sparkles className="w-5 h-5" />
                    구현 및 평가 가이드 보기
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default Step3DataRequirements;
