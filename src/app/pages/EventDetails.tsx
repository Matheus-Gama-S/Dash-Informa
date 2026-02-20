import { useParams, useNavigate } from "react-router";
import Layout from "../components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Calendar, TrendingUp, DollarSign } from "lucide-react";
import { eventDetails, mockEvents } from "../data/mockData";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = mockEvents.find((e) => e.id === id);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(value);
  };

  if (!event) {
    return (
      <Layout>
        <div className="p-8">
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-slate-600 mb-4">Evento não encontrado</p>
              <Button onClick={() => navigate("/dashboard")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar ao Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  const totalCredits = eventDetails.credits.reduce((sum, credit) => sum + credit.exchange, 0);
  const totalDebits = eventDetails.debits.reduce((sum, debit) => sum + debit.valueForeignCurrency, 0);

  return (
    <Layout>
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/dashboard")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao Dashboard
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-slate-900">{event.name}</h1>
              <Badge
                variant={event.status === "Atual" ? "default" : "secondary"}
                className={
                  event.status === "Atual"
                    ? "bg-green-100 text-green-800 hover:bg-green-100"
                    : ""
                }
              >
                {event.status}
              </Badge>
            </div>
            <p className="text-slate-600">ID do Evento: {event.id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-600">Última atualização</p>
            <p className="text-sm font-semibold text-slate-900">
              {eventDetails.lastUpdate}
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Event Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Coordenador</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {event.coordinator}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Cliente</p>
                  <p className="text-lg font-semibold text-slate-900">{event.client}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Data Início</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {event.startDate}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Data Fim</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {event.endDate}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Financial Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Credits */}
          <Card>
            <CardHeader className="bg-green-50">
              <CardTitle className="flex items-center justify-between">
                <span>Créditos (BRL)</span>
                <span className="text-green-600">{formatCurrency(totalCredits)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="text-right">Câmbio</TableHead>
                    <TableHead className="text-right">Valor Rec</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {eventDetails.credits.map((credit, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-sm">
                        {credit.client}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(credit.exchange)}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        {credit.valueRec.toFixed(8)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-green-50 font-bold">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(totalCredits)}
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Debits */}
          <Card>
            <CardHeader className="bg-red-50">
              <CardTitle className="flex items-center justify-between">
                <span>Débitos</span>
                <span className="text-red-600">{formatCurrency(totalDebits)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="max-h-[400px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fornecedor</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eventDetails.debits.map((debit, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium text-sm">
                          {debit.supplier}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(debit.valueForeignCurrency)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-red-50 font-bold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(totalDebits)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Receipts and Payments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recebimentos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">
                      {eventDetails.receipts.status}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-green-600">
                      {formatCurrency(eventDetails.receipts.value)}
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-slate-50 font-bold">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(eventDetails.receipts.total)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pagamentos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">
                      {eventDetails.payments.status}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-red-600">
                      {formatCurrency(eventDetails.payments.value)}
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-slate-50 font-bold">
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(eventDetails.payments.total)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Totals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Totais e Margem
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-2">Margem Atual</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(eventDetails.totals.currentMargin)}
                </p>
              </div>
              <div className="p-6 bg-purple-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-2">Margem Final</p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrency(eventDetails.totals.finalMargin)}
                </p>
              </div>
              <div className="p-6 bg-green-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-2">% Lucro</p>
                <p className="text-2xl font-bold text-green-600">
                  {eventDetails.totals.profitPercentage}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
