import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { QUESTIONS, MODULES } from '@shared/questions';

interface QuizPageProps {
  studentName: string;
  studentEmail: string;
  onComplete: (answers: Record<number, string>) => void;
}

export default function QuizPage({ studentName, studentEmail, onComplete }: QuizPageProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const currentModule = MODULES.find(m => m.id === currentQuestion.module);
  const progressPercentage = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  const questionsInModule = useMemo(() => {
    return QUESTIONS.filter(q => q.module === currentQuestion.module).map(q => q.id);
  }, [currentQuestion.module]);

  const currentQuestionInModule = questionsInModule.indexOf(currentQuestion.id) + 1;

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleFinish = () => {
    onComplete(answers);
  };

  const isLastQuestion = currentQuestionIndex === QUESTIONS.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-slate-900">
              Simulado de Design Gráfico
            </h1>
            <div className="text-sm text-slate-600">
              <p className="font-medium">{studentName}</p>
              <p className="text-xs">{studentEmail}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-700">
                Questão {currentQuestionIndex + 1} de {QUESTIONS.length}
              </span>
              <span className="text-sm text-slate-600">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>

        {/* Main Content */}
        <Card className="shadow-lg border-0 mb-6">
          <div className="p-8">
            {/* Module Info */}
            <div className="mb-6 pb-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 font-medium">
                    Módulo {currentQuestion.module}: {currentModule?.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Questão {currentQuestionInModule} de {questionsInModule.length}
                  </p>
                </div>
                <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  Módulo {currentQuestion.module}
                </div>
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">
                {currentQuestion.question}
              </h2>

              {/* Options */}
              <RadioGroup
                value={answers[currentQuestion.id] || ''}
                onValueChange={handleAnswerChange}
              >
                <div className="space-y-3">
                  {Object.entries(currentQuestion.alternatives).map(([key, value]) => (
                    <div key={key} className="flex items-center space-x-3 p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors">
                      <RadioGroupItem value={key} id={key} />
                      <Label
                        htmlFor={key}
                        className="flex-1 cursor-pointer font-medium text-slate-900"
                      >
                        <span className="text-blue-600 font-bold mr-3">{key.toUpperCase()})</span>
                        {value}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex gap-4 justify-between">
          <Button
            onClick={handlePrevious}
            disabled={isFirstQuestion}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </Button>

          {isLastQuestion ? (
            <Button
              onClick={handleFinish}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-8"
            >
              Finalizar Simulado
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold flex items-center gap-2"
            >
              Próxima
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Question Navigator */}
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md border border-slate-200">
          <p className="text-sm font-semibold text-slate-700 mb-4">Navegação Rápida</p>
          <div className="grid grid-cols-10 gap-2">
            {QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`w-full aspect-square rounded text-xs font-semibold transition-all ${
                  idx === currentQuestionIndex
                    ? 'bg-blue-600 text-white shadow-md'
                    : answers[q.id]
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                title={`Questão ${idx + 1}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
