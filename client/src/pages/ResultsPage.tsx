import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QUESTIONS, MODULES } from '@shared/questions';

interface ResultsPageProps {
  studentName: string;
  studentEmail: string;
  answers: Record<number, string>;
  onViewAnswer: () => void;
  onRestart: () => void;
}

export default function ResultsPage({
  studentName,
  studentEmail,
  answers,
  onViewAnswer,
  onRestart,
}: ResultsPageProps) {
  const results = useMemo(() => {
    let totalCorrect = 0;
    const moduleResults: Record<number, { correct: number; total: number }> = {};

    QUESTIONS.forEach(question => {
      const isCorrect = answers[question.id] === question.correctAnswer;
      if (isCorrect) totalCorrect++;

      if (!moduleResults[question.module]) {
        moduleResults[question.module] = { correct: 0, total: 0 };
      }
      moduleResults[question.module].total++;
      if (isCorrect) {
        moduleResults[question.module].correct++;
      }
    });

    const percentageScore = Math.round((totalCorrect / QUESTIONS.length) * 100);

    const chartData = MODULES.map(module => {
      const result = moduleResults[module.id] || { correct: 0, total: 0 };
      return {
        name: `Módulo ${module.id}`,
        acertos: result.correct,
        total: result.total,
        percentual: Math.round((result.correct / result.total) * 100),
      };
    });

    return {
      totalCorrect,
      percentageScore,
      chartData,
      moduleResults,
    };
  }, [answers]);

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (percentage: number) => {
    if (percentage >= 80) return 'Excelente!';
    if (percentage >= 60) return 'Bom!';
    if (percentage >= 40) return 'Regular';
    return 'Precisa melhorar';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Simulado Concluído!
          </h1>
          <p className="text-slate-600">
            Aqui está o resumo do seu desempenho
          </p>
        </div>

        {/* Main Score Card */}
        <Card className="shadow-xl border-0 mb-8 bg-gradient-to-br from-white to-slate-50">
          <div className="p-8">
            <div className="text-center mb-8">
              <p className="text-slate-600 mb-2">Aluno: <span className="font-semibold text-slate-900">{studentName}</span></p>
              <p className="text-sm text-slate-500">{studentEmail}</p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
              {/* Score Circle */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-32 h-32 mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke={
                        results.percentageScore >= 80
                          ? '#16a34a'
                          : results.percentageScore >= 60
                          ? '#2563eb'
                          : results.percentageScore >= 40
                          ? '#eab308'
                          : '#dc2626'
                      }
                      strokeWidth="8"
                      strokeDasharray={`${(results.percentageScore / 100) * 339.29} 339.29`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-4xl font-bold ${getScoreColor(results.percentageScore)}`}>
                      {results.percentageScore}%
                    </span>
                    <span className="text-xs text-slate-600">Acerto</span>
                  </div>
                </div>
                <p className={`text-lg font-semibold ${getScoreColor(results.percentageScore)}`}>
                  {getScoreLabel(results.percentageScore)}
                </p>
              </div>

              {/* Score Details */}
              <div className="flex flex-col justify-center space-y-4">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <p className="text-sm text-blue-900 font-medium">Questões Corretas</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {results.totalCorrect}/{QUESTIONS.length}
                  </p>
                </div>
                <div className="bg-slate-100 rounded-lg p-4 border border-slate-300">
                  <p className="text-sm text-slate-700 font-medium">Questões Incorretas</p>
                  <p className="text-3xl font-bold text-slate-600">
                    {QUESTIONS.length - results.totalCorrect}/{QUESTIONS.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Performance by Module */}
        <Card className="shadow-lg border-0 mb-8">
          <div className="p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Desempenho por Módulo
            </h2>

            {/* Chart */}
            <div className="mb-8 bg-slate-50 rounded-lg p-4">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={results.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="acertos" fill="#3b82f6" name="Acertos" />
                  <Bar dataKey="total" fill="#e2e8f0" name="Total" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Module Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MODULES.map(module => {
                const moduleResult = results.moduleResults[module.id] || { correct: 0, total: 0 };
                const percentage = Math.round((moduleResult.correct / moduleResult.total) * 100);

                return (
                  <div key={module.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-slate-900 text-sm">
                        {module.name}
                      </p>
                      <span className="text-sm font-bold text-blue-600">
                        {moduleResult.correct}/{moduleResult.total}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2 mb-2" />
                    <p className="text-xs text-slate-600">
                      {percentage}% de acerto
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={onViewAnswer}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-8"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Ver Gabarito
          </Button>
          <Button
            onClick={onRestart}
            variant="outline"
            className="font-semibold px-8"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Fazer Novamente
          </Button>
        </div>
      </div>
    </div>
  );
}
