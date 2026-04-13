import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, XCircle, Home } from 'lucide-react';
import { QUESTIONS, MODULES } from '@shared/questions';

interface AnswerKeyPageProps {
  answers: Record<number, string>;
  onHome: () => void;
}

export default function AnswerKeyPage({ answers, onHome }: AnswerKeyPageProps) {
  const [selectedModule, setSelectedModule] = useState(1);

  const moduleQuestions = useMemo(() => {
    return QUESTIONS.filter(q => q.module === selectedModule);
  }, [selectedModule]);

  const stats = useMemo(() => {
    let totalCorrect = 0;
    let moduleCorrect = 0;

    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        totalCorrect++;
        if (q.module === selectedModule) moduleCorrect++;
      }
    });

    return {
      totalCorrect,
      moduleCorrect,
      moduleTotal: moduleQuestions.length,
    };
  }, [answers, selectedModule, moduleQuestions]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Gabarito Comentado
          </h1>
          <p className="text-slate-600">
            Confira suas respostas e as respostas corretas
          </p>
        </div>

        {/* Stats */}
        <Card className="shadow-lg border-0 mb-8 bg-gradient-to-r from-blue-50 to-slate-50">
          <div className="p-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm text-slate-600 font-medium">Acertos Totais</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats.totalCorrect}/{QUESTIONS.length}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 font-medium">Acertos neste Módulo</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.moduleCorrect}/{stats.moduleTotal}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-600 font-medium">Percentual</p>
                <p className="text-3xl font-bold text-slate-900">
                  {Math.round((stats.totalCorrect / QUESTIONS.length) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Module Tabs */}
        <Card className="shadow-lg border-0 mb-8">
          <div className="p-8">
            <Tabs value={`module-${selectedModule}`} onValueChange={(v) => setSelectedModule(parseInt(v.split('-')[1]))}>
              <TabsList className="grid w-full grid-cols-6 mb-8">
                {MODULES.map(module => (
                  <TabsTrigger key={module.id} value={`module-${module.id}`} className="text-xs">
                    Módulo {module.id}
                  </TabsTrigger>
                ))}
              </TabsList>

              {MODULES.map(module => (
                <TabsContent key={module.id} value={`module-${module.id}`} className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">
                      {module.name}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {stats.moduleCorrect} de {stats.moduleTotal} questões corretas
                    </p>
                  </div>

                  {moduleQuestions.map((question, idx) => {
                    const studentAnswer = answers[question.id];
                    const isCorrect = studentAnswer === question.correctAnswer;
                    const answered = studentAnswer !== undefined;

                    return (
                      <div key={question.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        {/* Question Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <p className="font-semibold text-slate-900 mb-2">
                              Questão {idx + 1}
                            </p>
                            <p className="text-slate-700">
                              {question.question}
                            </p>
                          </div>
                          {answered && (
                            <div className="ml-4">
                              {isCorrect ? (
                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                              ) : (
                                <XCircle className="w-6 h-6 text-red-600" />
                              )}
                            </div>
                          )}
                        </div>

                        {/* Options */}
                        <div className="space-y-2 mb-4">
                          {Object.entries(question.alternatives).map(([key, value]) => {
                            const isStudentAnswer = key === studentAnswer;
                            const isCorrectAnswer = key === question.correctAnswer;

                            let bgColor = 'bg-slate-50';
                            let borderColor = 'border-slate-200';
                            let textColor = 'text-slate-900';

                            if (isCorrectAnswer) {
                              bgColor = 'bg-green-50';
                              borderColor = 'border-green-300';
                              textColor = 'text-green-900';
                            } else if (isStudentAnswer && !isCorrect) {
                              bgColor = 'bg-red-50';
                              borderColor = 'border-red-300';
                              textColor = 'text-red-900';
                            }

                            return (
                              <div
                                key={key}
                                className={`p-3 rounded-lg border ${borderColor} ${bgColor} ${textColor}`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className="font-bold min-w-fit">
                                    {key.toUpperCase()})
                                  </span>
                                  <div className="flex-1">
                                    <p className="font-medium">{value}</p>
                                    {isCorrectAnswer && (
                                      <p className="text-xs mt-1 font-semibold">✓ Resposta Correta</p>
                                    )}
                                    {isStudentAnswer && !isCorrect && (
                                      <p className="text-xs mt-1 font-semibold">✗ Sua Resposta</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Result Summary */}
                        <div className="pt-4 border-t border-slate-200">
                          {answered ? (
                            isCorrect ? (
                              <p className="text-sm text-green-600 font-semibold flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4" />
                                Você acertou!
                              </p>
                            ) : (
                              <p className="text-sm text-red-600 font-semibold flex items-center gap-2">
                                <XCircle className="w-4 h-4" />
                                Resposta incorreta. A correta é a alternativa{' '}
                                <span className="uppercase font-bold">{question.correctAnswer}</span>
                              </p>
                            )
                          ) : (
                            <p className="text-sm text-slate-600 font-semibold">
                              Você não respondeu esta questão
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </Card>

        {/* Action Button */}
        <div className="flex justify-center">
          <Button
            onClick={onHome}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8"
          >
            <Home className="w-4 h-4 mr-2" />
            Voltar ao Início
          </Button>
        </div>
      </div>
    </div>
  );
}
