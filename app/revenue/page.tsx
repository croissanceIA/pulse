"use client";

import {
  monthlyRevenue,
  rpmCpmData,
  revenuePerVideo,
  revenueStats,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";
import { DollarSign, TrendingUp, Award, BarChart3 } from "lucide-react";

const statCards = [
  {
    label: "Total Revenus (12 mois)",
    value: revenueStats.totalRevenu,
    icon: DollarSign,
  },
  {
    label: "Revenu Mensuel Moyen",
    value: revenueStats.revenuMensuelMoyen,
    icon: TrendingUp,
  },
  {
    label: "Meilleur Mois",
    value: revenueStats.meilleurMois,
    icon: Award,
  },
  {
    label: "RPM Moyen",
    value: revenueStats.rpmMoyen,
    icon: BarChart3,
  },
];

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  color: "hsl(var(--foreground))",
};

const axisTickStyle = {
  fontSize: 12,
  fill: "hsl(var(--muted-foreground))",
};

function formatVues(vues: number): string {
  if (vues >= 1000) {
    return `${(vues / 1000).toFixed(1)}K`;
  }
  return vues.toString();
}

export default function RevenuePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Revenus</h1>
        <p className="text-muted-foreground mt-1">
          Suivi de vos revenus et monétisation
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-lg bg-violet-600/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-violet-400" />
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stacked Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenus par mois</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyRevenue}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                  />
                  <XAxis
                    dataKey="mois"
                    tick={axisTickStyle}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={axisTickStyle}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                  <Bar
                    dataKey="adsense"
                    stackId="revenue"
                    fill="#8B5CF6"
                    name="AdSense"
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar
                    dataKey="sponsoring"
                    stackId="revenue"
                    fill="#A78BFA"
                    name="Sponsoring"
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar
                    dataKey="affiliations"
                    stackId="revenue"
                    fill="#C4B5FD"
                    name="Affiliations"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Line Chart - RPM & CPM */}
        <Card>
          <CardHeader>
            <CardTitle>RPM & CPM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rpmCpmData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                  />
                  <XAxis
                    dataKey="mois"
                    tick={axisTickStyle}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={axisTickStyle}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) => `$${value}`}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="rpm"
                    stroke="#8B5CF6"
                    name="RPM"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="cpm"
                    stroke="#A78BFA"
                    name="CPM"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue per Video Table */}
      <Card>
        <CardHeader>
          <CardTitle>Revenus par vidéo</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Titre</TableHead>
                <TableHead className="text-right">Revenus ($)</TableHead>
                <TableHead className="text-right">Vues</TableHead>
                <TableHead className="text-right">RPM ($)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {revenuePerVideo.map((video) => (
                <TableRow key={video.title}>
                  <TableCell className="font-medium">{video.title}</TableCell>
                  <TableCell className="text-right">${video.revenus}</TableCell>
                  <TableCell className="text-right">
                    {formatVues(video.vues)}
                  </TableCell>
                  <TableCell className="text-right">
                    ${video.rpm.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
