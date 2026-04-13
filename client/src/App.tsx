import { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import { toast } from 'sonner';
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAuth } from './_core/hooks/useAuth';
import { trpc } from './lib/trpc';
import StudentEntry from "./pages/StudentEntry";
import QuizPage from "./pages/QuizPage";
import ResultsPage from "./pages/ResultsPage";
import AnswerKeyPage from "./pages/AnswerKeyPage";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";
import { Loader2 } from 'lucide-react';
import { QUESTIONS } from '@shared/questions';

type AppState = 'entry' | 'quiz' | 'results' | 'answerKey' | 'admin';

function AppContent() {
  const { user, loading: authLoading, logout } = useAuth();
  const [appState, setAppState] = useState<AppState>('entry');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentAnswers, setStudentAnswers] = useState<Record<number, string>>({});
  const [isSaving, setIsSaving] = useState(false);

  const submitResultsMutation = trpc.quiz.submitResults.useMutation();

  // Auto-redirect admin to admin panel
  useEffect(() => {
    if (user?.role === 'admin') {
      setAppState('admin');
    }
  }, [user]);

  const handleStudentEntry = (name: string, email: string) => {
    setStudentName(name);
    setStudentEmail(email);
    setAppState('quiz');
  };

  const handleQuizComplete = async (answers: Record<number, string>) => {
    setStudentAnswers(answers);

    // Calculate score
    let totalCorrect = 0;
    const answerDetails: Array<{
      questionId: number;
      studentAnswer: 'a' | 'b' | 'c' | 'd' | 'e';
      correctAnswer: 'a' | 'b' | 'c' | 'd' | 'e';
      isCorrect: boolean;
    }> = [];

    QUESTIONS.forEach(question => {
      const studentAnswer = answers[question.id] as 'a' | 'b' | 'c' | 'd' | 'e' | undefined;
      const isCorrect = studentAnswer === question.correctAnswer;

      if (isCorrect) totalCorrect++;

      answerDetails.push({
        questionId: question.id,
        studentAnswer: (studentAnswer || 'a') as 'a' | 'b' | 'c' | 'd' | 'e',
        correctAnswer: question.correctAnswer,
        isCorrect,
      });
    });

    const percentageScore = Math.round((totalCorrect / QUESTIONS.length) * 100);

    // Save to database
    setIsSaving(true);
    try {
      await submitResultsMutation.mutateAsync({
        studentName,
        studentEmail,
        totalScore: totalCorrect,
        percentageScore,
        answers: answerDetails,
      });
      toast.success('Resultado salvo com sucesso!');
      setAppState('results');
    } catch (error) {
      console.error('Error saving results:', error);
      toast.error('Erro ao salvar resultado. Tente novamente.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleViewAnswerKey = () => {
    setAppState('answerKey');
  };

  const handleRestart = () => {
    setStudentName('');
    setStudentEmail('');
    setStudentAnswers({});
    setAppState('entry');
  };

  const handleLogout = () => {
    logout();
    handleRestart();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  // Admin panel
  if (user?.role === 'admin' && appState === 'admin') {
    return <AdminPanel onLogout={handleLogout} />;
  }

  // Student flow
  if (appState === 'entry') {
    return <StudentEntry onSubmit={handleStudentEntry} />;
  }

  if (appState === 'quiz') {
    return (
      <QuizPage
        studentName={studentName}
        studentEmail={studentEmail}
        onComplete={handleQuizComplete}
      />
    );
  }

  if (appState === 'results') {
    return (
      <ResultsPage
        studentName={studentName}
        studentEmail={studentEmail}
        answers={studentAnswers}
        onViewAnswer={handleViewAnswerKey}
        onRestart={handleRestart}
      />
    );
  }

  if (appState === 'answerKey') {
    return (
      <AnswerKeyPage
        answers={studentAnswers}
        onHome={handleRestart}
      />
    );
  }

  return <NotFound />;
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <AppContent />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
