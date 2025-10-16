
import React from 'react';
import { BookOpen } from './Icons';

interface HeaderProps {
    currentStep: number;
}

const Header: React.FC<HeaderProps> = ({ currentStep }) => {
    return (
        <header className="bg-white rounded-lg shadow-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-3">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                    <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        추천 알고리즘 학습 & 기획 가이드
                    </h1>
                    <p className="text-gray-600 text-sm">
                        알고리즘 학습 → 프로젝트 선택 → 데이터 확인 → 구현 및 평가 순서로 진행하세요
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2 mt-4">
                {[1, 2, 3, 4].map((step) => (
                    <React.Fragment key={step}>
                        <div className={`flex items-center gap-2 ${currentStep >= step ? 'text-purple-600' : 'text-gray-400'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${
                                currentStep >= step ? 'bg-purple-600 text-white' : 'bg-gray-200'
                            }`}>
                                {step}
                            </div>
                            <span className="text-sm font-semibold hidden sm:inline">
                                {step === 1 && '알고리즘 학습'}
                                {step === 2 && '프로젝트 선택'}
                                {step === 3 && '데이터 확인'}
                                {step === 4 && '구현 및 평가'}
                            </span>
                        </div>
                        {step < 4 && (
                            <div className="flex-1 h-1 rounded-full bg-gray-200">
                                <div
                                    className={`h-1 rounded-full bg-purple-600 transition-all duration-500 ${currentStep > step ? 'w-full' : 'w-0'}`}
                                ></div>
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </header>
    );
};

export default Header;
