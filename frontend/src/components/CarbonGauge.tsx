import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface CarbonGaugeProps {
    currentEmissions: number;
    monthlyTarget: number;
}

export function CarbonGauge({ currentEmissions, monthlyTarget }: CarbonGaugeProps) {
    // Cap at 100% for the gauge UI
    const percentage = Math.min((currentEmissions / monthlyTarget) * 100, 100);
    const remaining = 100 - percentage;

    const data = [
        { name: 'Used', value: percentage },
        { name: 'Remaining', value: remaining },
    ];

    // Determine color based on threshold
    let color = '#10b981'; // emerald-500 (Good)
    if (percentage > 75) color = '#f59e0b'; // amber-500 (Warning)
    if (percentage > 90) color = '#ef4444'; // red-500 (Danger)

    return (
        <div className="relative w-full h-full flex items-center justify-center min-h-[200px]">
            <div className="absolute inset-0">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            startAngle={180}
                            endAngle={0}
                            innerRadius="70%"
                            outerRadius="100%"
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={4}
                        >
                            <Cell key="cell-0" fill={color} />
                            <Cell key="cell-1" fill="#f1f5f9" /> {/* slate-100 */}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Overlay Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-6">
                <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-gray-900 tracking-tighter">
                        {Math.round(currentEmissions)}
                    </span>
                    <span className="text-xl font-bold text-gray-400">
                        kg
                    </span>
                </div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-1">
                    CO₂e / {monthlyTarget}kg
                </span>
            </div>
        </div>
    );
}
