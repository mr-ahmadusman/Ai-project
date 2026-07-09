import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

interface ScoreChartProps {
  data: any[];
  type?: 'line' | 'area' | 'bar';
  theme?: 'azure' | 'admin';
  height?: number;
  dataKey?: string;
  xAxisKey?: string;
}

export function ScoreChart({ 
  data, 
  type = 'line', 
  theme = 'azure', 
  height = 300,
  dataKey = 'score',
  xAxisKey = 'date'
}: ScoreChartProps) {
  
  // Theme colors
  const strokeColor = theme === 'admin' ? '#02F5A1' : '#003152'; // admin primary vs azure primary
  const fillColor = theme === 'admin' ? '#02F5A1' : '#ADDFF1'; // admin primary vs azure secondary
  const gridColor = theme === 'admin' ? '#1C3A40' : '#E2E8F0';
  const textColor = theme === 'admin' ? '#8FB5AE' : '#64748B';

  const commonProps = {
    data,
    margin: { top: 10, right: 10, left: -20, bottom: 0 },
  };

  const renderTooltip = () => {
    return (
      <Tooltip
        contentStyle={{ 
          backgroundColor: theme === 'admin' ? '#0F2A2F' : '#FFFFFF',
          borderColor: theme === 'admin' ? '#1C3A40' : '#E2E8F0',
          color: theme === 'admin' ? '#E6FDF6' : '#1E293B',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
        }}
        itemStyle={{ color: strokeColor, fontWeight: 'bold' }}
      />
    );
  };

  const renderAxes = () => (
    <>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
      <XAxis 
        dataKey={xAxisKey} 
        axisLine={false} 
        tickLine={false} 
        tick={{ fill: textColor, fontSize: 12 }} 
        dy={10}
      />
      <YAxis 
        axisLine={false} 
        tickLine={false} 
        tick={{ fill: textColor, fontSize: 12 }} 
      />
      {renderTooltip()}
    </>
  );

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'line' ? (
          <LineChart {...commonProps}>
            {renderAxes()}
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={strokeColor} 
              strokeWidth={3}
              dot={{ r: 4, fill: fillColor, strokeWidth: 2, stroke: theme === 'admin' ? '#07191E' : '#FFFFFF' }}
              activeDot={{ r: 6, fill: strokeColor }}
            />
          </LineChart>
        ) : type === 'area' ? (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={fillColor} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={fillColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            {renderAxes()}
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              stroke={strokeColor} 
              strokeWidth={3}
              fillOpacity={1} 
              fill={`url(#color${dataKey})`} 
            />
          </AreaChart>
        ) : (
          <BarChart {...commonProps}>
            {renderAxes()}
            <Bar 
              dataKey={dataKey} 
              fill={strokeColor} 
              radius={[4, 4, 0, 0]} 
            />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
