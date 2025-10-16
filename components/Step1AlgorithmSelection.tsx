import React from 'react';
import { algorithms } from '../constants';
import { BookOpen, ChevronRight } from './Icons';
import SelectionCriteria from './SelectionCriteria';
import SystemArchitecture from './SystemArchitecture';

interface Step1AlgorithmSelectionProps {
    onSelectAlgorithm: (key: string) => void;
}

const Step1AlgorithmSelection: React.FC<Step1AlgorithmSelectionProps> = ({ onSelectAlgorithm }) => {
    return (
        <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 mb-6">
                <h3 className="font-bold text-blue-900 flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5" />
                    1단계: 추천 알고리즘 학습
                </h3>
                <p className="text-sm text-blue-800">
                    각 알고리즘의 원리, 장단점, 활용 사례를 학습하고 하나를 선택하세요.
                </p>
            </div>

            <SystemArchitecture />

            <SelectionCriteria />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(algorithms).map(([key, algo]) => (
                    <div
                        key={key}
                        onClick={() => onSelectAlgorithm(key)}
                        className="border-2 border-gray-200 rounded-lg p-4 hover:border-indigo-500 hover:shadow-lg transition cursor-pointer bg-white flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 mb-1">{algo.name}</h3>
                                    <p className="text-xs text-gray-600 mb-2">{algo.description}</p>
                                    <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                                        {algo.difficulty}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2 text-xs">
                                <div>
                                    <p className="font-semibold text-green-700 mb-1">✅ 장점:</p>
                                    <ul className="text-gray-600 space-y-0.5">
                                        {algo.pros.slice(0, 2).map((pro, i) => (
                                            <li key={i}>• {pro}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-semibold text-blue-700 mb-1">📌 실제 사례:</p>
                                    <p className="text-gray-600">{algo.useCases[0]}</p>
                                </div>
                                <div>
                                    <p className="font-semibold text-orange-700 mb-1">💡 적합한 경우:</p>
                                    <p className="text-gray-600">{algo.whenToUse[0]}</p>
                                </div>
                            </div>
                        </div>

                        <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2 text-sm font-semibold">
                            자세히 보기
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Step1AlgorithmSelection;