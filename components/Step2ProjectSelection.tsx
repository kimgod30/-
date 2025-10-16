
import React from 'react';
import { algorithms, projectsByAlgorithm } from '../constants';
import { ArrowLeft, ChevronRight, Info, Lightbulb, Target, GitBranch, Key } from './Icons';

interface Step2ProjectSelectionProps {
    selectedAlgorithmKey: string;
    onSelectProject: (key: string) => void;
    onGoBack: () => void;
}

const Step2ProjectSelection: React.FC<Step2ProjectSelectionProps> = ({ selectedAlgorithmKey, onSelectProject, onGoBack }) => {
    const algo = algorithms[selectedAlgorithmKey];
    const projects = projectsByAlgorithm[selectedAlgorithmKey] || [];

    if (!algo) {
        return (
            <div>
                <p>알고리즘을 찾을 수 없습니다. 이전 단계로 돌아가세요.</p>
                <button onClick={onGoBack} className="text-indigo-600">돌아가기</button>
            </div>
        );
    }
    
    return (
        <div className="space-y-4">
            <button onClick={onGoBack} className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm mb-4 font-semibold">
                <ArrowLeft className="w-4 h-4" />
                알고리즘 선택으로 돌아가기
            </button>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200 mb-6">
                <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
                    <Lightbulb className="w-5 h-5" />
                    2단계: 프로젝트 주제 선택
                </h3>
                <p className="text-sm text-purple-800 mb-2">
                    선택한 알고리즘: <strong>{algo.name}</strong>
                </p>
                <p className="text-sm text-purple-800">
                    이 알고리즘으로 구현 가능한 프로젝트들입니다. 하나를 선택하세요.
                </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200 mb-4">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Info className="w-4 h-4 text-indigo-600" />
                    알고리즘 상세 정보
                </h4>
                
                <div className="bg-indigo-50 rounded-lg p-4 mb-4 border border-indigo-200">
                    <h5 className="font-bold text-indigo-900 mb-3 flex items-center gap-2">
                        <GitBranch className="w-5 h-5" />
                        기술적 위치 및 핵심 아이디어
                    </h5>
                    <div className="space-y-3 text-sm">
                        <div className="flex items-start"><strong className="w-28 inline-block flex-shrink-0">세대 구분:</strong> <span className="text-gray-700">{algo.generation}</span></div>
                        <div className="flex items-start"><strong className="w-28 inline-block flex-shrink-0">핵심 패러다임:</strong> <span className="text-gray-700">{algo.paradigm}</span></div>
                        <div className="flex items-start">
                             <strong className="w-28 inline-block flex-shrink-0">
                                <Key className="w-4 h-4 inline-block mr-1" />
                                핵심 개념:
                            </strong>
                            <span className="text-gray-700">{algo.keyConcept}</span>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 text-sm">
                    <div>
                        <p className="font-semibold text-gray-700 mb-2">🔄 작동 원리:</p>
                        <ol className="list-decimal list-inside text-gray-600 space-y-1">
                            {algo.howItWorks.map((step, i) => (
                                <li key={i}>{step}</li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <p className="font-semibold text-gray-700 mb-2">📚 학습 자료:</p>
                        <ul className="text-gray-600 space-y-1">
                            {algo.studyResources.map((resource, i) => (
                                <li key={i} className="flex items-start"><span className="mr-2">-</span>{resource}</li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-semibold text-green-700 mb-1">✅ 장점:</p>
                            <ul className="text-gray-600 list-disc list-inside">
                                {algo.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-red-700 mb-1">⚠️ 단점:</p>
                            <ul className="text-gray-600 list-disc list-inside">
                                {algo.cons.map((con, i) => <li key={i}>{con}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        onClick={() => onSelectProject(project.id)}
                        className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-500 hover:shadow-lg transition cursor-pointer bg-white flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2">{project.title}</h3>
                            <p className="text-xs text-gray-600 mb-3">{project.description}</p>
                            <div className="flex flex-wrap gap-1 mb-3">
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">{project.difficulty}</span>
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">{project.timeline}</span>
                            </div>
                            <div className="space-y-1 text-xs">
                                <p className="text-gray-600"><span className="font-semibold">도메인:</span> {project.domains.join(', ')}</p>
                                <p className="text-green-600 font-semibold flex items-center">
                                    <Target className="w-3 h-3 inline mr-1" />
                                    기대효과: {project.impact}
                                </p>
                            </div>
                        </div>
                        <button className="mt-4 w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2 text-sm font-semibold">
                            선택하기
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Step2ProjectSelection;
