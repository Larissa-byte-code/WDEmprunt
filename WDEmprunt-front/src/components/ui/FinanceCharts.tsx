// src/components/ui/FinanceCharts.tsx
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface LineChartProps {
  data: any[];
  xKey: string;
  series1Key: string;
  series1Name: string;
  series2Key: string;
  series2Name: string;
}

export const EvolutionChart = ({
  data,
  xKey,
  series1Key,
  series1Name,
  series2Key,
  series2Name,
}: LineChartProps) => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 12, fill: "#64748b" }}
            minTickGap={30}
          />
          <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
          <Tooltip
            formatter={(value: number) =>
              value.toLocaleString("fr-FR", {
                style: "currency",
                currency: "EUR",
              })
            }
          />
          <Legend />
          <Area
            type="monotone"
            dataKey={series1Key}
            name={series1Name}
            stroke="#E4B62D"
            fill="#E4B62D"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey={series2Key}
            name={series2Name}
            stroke="#CD5F4A"
            fill="#CD5F4A"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

interface DonutChartProps {
  partInterets: number;
  labelInterets: string;
  labelCapital: string;
}

export const RepartitionDonutChart = ({
  partInterets,
  labelInterets,
  labelCapital,
}: DonutChartProps) => {
  const partCapital = Number((100 - partInterets).toFixed(1));
  const data = [
    { name: labelInterets, value: partInterets, color: "#E4B62D" },
    { name: labelCapital, value: partCapital, color: "#CD5F4A" },
  ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={4}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `${value} %`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
