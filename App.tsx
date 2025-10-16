
import React, { useState } from 'react';
import Header from './components/Header';
import Step1AlgorithmSelection from './components/Step1AlgorithmSelection';
import Step2ProjectSelection from './components/Step2ProjectSelection';
import Step3DataRequirements from './components/Step3DataRequirements';
import Step4ImplementationGuide from './components/Step4ImplementationGuide';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAlgorithmKey, setSelectedAlgorithmKey] = useState<string | null>(null);
  const [selectedProjectKey, setSelectedProjectKey] = useState<string | null>(null);

  const handleSelectAlgorithm = (key: string) => {
    setSelectedAlgorithmKey(key);
    setCurrentStep(2);
  };

  const handleSelectProject = (key: string) => {
    setSelectedProjectKey(key);
    setCurrentStep(3);
  };

  const handleGoToStep4 = () => {
    setCurrentStep(4);
  };

  const goBackToStep = (step: number) => {
    setCurrentStep(step);
    if (step === 1) {
      setSelectedAlgorithmKey(null);
      setSelectedProjectKey(null);
    }
    if (step === 2) {
      setSelectedProjectKey(null);
    }
  };
  
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1AlgorithmSelection onSelectAlgorithm={handleSelectAlgorithm} />;
      case 2:
        if (!selectedAlgorithmKey) return null;
        return (
          <Step2ProjectSelection
            selectedAlgorithmKey={selectedAlgorithmKey}
            onSelectProject={handleSelectProject}
            onGoBack={() => goBackToStep(1)}
          />
        );
      case 3:
        if (!selectedProjectKey) return null;
        return (
          <Step3DataRequirements
            selectedProjectKey={selectedProjectKey}
            onGoBack={() => goBackToStep(2)}
            onGoNext={handleGoToStep4}
          />
        );
      case 4:
        if (!selectedAlgorithmKey || !selectedProjectKey) return null;
        return (
            <Step4ImplementationGuide
                selectedAlgorithmKey={selectedAlgorithmKey}
                selectedProjectKey={selectedProjectKey}
                onGoBack={() => goBackToStep(3)}
            />
        );
      default:
        return <Step1AlgorithmSelection onSelectAlgorithm={handleSelectAlgorithm} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        <Header currentStep={currentStep} />
        <main className="bg-white rounded-lg shadow-xl p-6">
          {renderCurrentStep()}
        </main>
      </div>
    </div>
  );
};

export default App;
