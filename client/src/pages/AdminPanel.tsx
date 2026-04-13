import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Loader2, Search, Eye, LogOut } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AdminPanelProps {
  onLogout: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResult, setSelectedResult] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { data: results, isLoading, error } = trpc.quiz.getAllResults.useQuery();

  const filteredResults = results?.filter(result =>
    result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    result.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleViewDetails = (result: any) => {
    setSelectedResult(result);
    setIsDetailOpen(true);
  };

  const getScoreBadgeColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-100 text-green-800';
    if (percentage >= 60) return 'bg-blue-100 text-blue-800';
    if (percentage >= 40) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Painel Administrativo
            </h1>
            <p className="text-slate-600 mt-1">
              Visualize e acompanhe os resultados dos alunos
            </p>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </Button>
        </div>

        {/* Search Bar */}
        <Card className="shadow-lg border-0 mb-6">
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Buscar por nome ou e-mail do aluno..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="shadow-md border-0">
            <div className="p-6">
              <p className="text-sm text-slate-600 font-medium">Total de Alunos</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">
                {results?.length || 0}
              </p>
            </div>
          </Card>
          <Card className="shadow-md border-0">
            <div className="p-6">
              <p className="text-sm text-slate-600 font-medium">Média de Acertos</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {results && results.length > 0
                  ? Math.round(
                      results.reduce((sum, r) => sum + r.percentageScore, 0) /
                        results.length
                    )
                  : 0}
                %
              </p>
            </div>
          </Card>
          <Card className="shadow-md border-0">
            <div className="p-6">
              <p className="text-sm text-slate-600 font-medium">Melhor Resultado</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {results && results.length > 0
                  ? Math.max(...results.map(r => r.percentageScore))
                  : 0}
                %
              </p>
            </div>
          </Card>
          <Card className="shadow-md border-0">
            <div className="p-6">
              <p className="text-sm text-slate-600 font-medium">Pior Resultado</p>
              <p className="text-3xl font-bold text-red-600 mt-2">
                {results && results.length > 0
                  ? Math.min(...results.map(r => r.percentageScore))
                  : 0}
                %
              </p>
            </div>
          </Card>
        </div>

        {/* Results Table */}
        <Card className="shadow-lg border-0">
          <div className="p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Resultados dos Alunos
            </h2>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                Erro ao carregar resultados. Verifique sua autenticação.
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-600">
                  {searchTerm
                    ? 'Nenhum resultado encontrado'
                    : 'Nenhum resultado registrado ainda'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-slate-200">
                      <TableHead className="text-slate-900 font-semibold">Nome</TableHead>
                      <TableHead className="text-slate-900 font-semibold">E-mail</TableHead>
                      <TableHead className="text-slate-900 font-semibold text-center">Pontuação</TableHead>
                      <TableHead className="text-slate-900 font-semibold text-center">Percentual</TableHead>
                      <TableHead className="text-slate-900 font-semibold">Data</TableHead>
                      <TableHead className="text-slate-900 font-semibold text-center">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResults.map((result) => (
                      <TableRow key={result.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <TableCell className="font-medium text-slate-900">
                          {result.studentName}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {result.studentEmail}
                        </TableCell>
                        <TableCell className="text-center font-semibold text-slate-900">
                          {result.totalScore}/30
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            className={`${getScoreBadgeColor(
                              result.percentageScore
                            )} font-semibold`}
                          >
                            {result.percentageScore}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-600 text-sm">
                          {formatDate(result.createdAt)}
                        </TableCell>
                        <TableCell className="text-center">
                          <Button
                            onClick={() => handleViewDetails(result)}
                            size="sm"
                            variant="outline"
                            className="flex items-center gap-1 mx-auto"
                          >
                            <Eye className="w-4 h-4" />
                            Ver
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalhes do Resultado</DialogTitle>
          </DialogHeader>
          {selectedResult && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600">Nome do Aluno</p>
                  <p className="font-semibold text-slate-900">
                    {selectedResult.studentName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">E-mail</p>
                  <p className="font-semibold text-slate-900">
                    {selectedResult.studentEmail}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Pontuação</p>
                  <p className="font-semibold text-slate-900">
                    {selectedResult.totalScore}/30
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Percentual</p>
                  <p className="font-semibold text-slate-900">
                    {selectedResult.percentageScore}%
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-slate-600">Data da Realização</p>
                  <p className="font-semibold text-slate-900">
                    {formatDate(selectedResult.createdAt)}
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <p className="text-sm text-slate-600 mb-3">Respostas do Aluno</p>
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {selectedResult.answers?.map((answer: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-2 rounded text-sm ${
                        answer.isCorrect
                          ? 'bg-green-50 text-green-900'
                          : 'bg-red-50 text-red-900'
                      }`}
                    >
                      <span className="font-semibold">Q{answer.questionId}:</span>{' '}
                      {answer.studentAnswer.toUpperCase()} (Correta:{' '}
                      {answer.correctAnswer.toUpperCase()})
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
