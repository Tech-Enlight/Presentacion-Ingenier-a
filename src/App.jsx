import React from 'react';
import {
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, BarChart, Bar, Cell
} from 'recharts';
import {
    CheckCircle,
    MapPin,
    ShieldCheck,
    History,
    Calendar,
    Target,
    FileText,
    AlertCircle,
    Users,
    UserCheck
} from 'lucide-react';

const App = () => {
    // Paleta Cromática Enlight
    const colors = {
        acero: '#293C47',
        jade: '#00AD88',
        cerceta: '#3D7D9C',
        marino: '#121926',
        gris: '#B1B3B3',
        jade_light: '#00AD8866',
        jade_ultra_light: '#00AD8833'
    };

    // Estadísticas generales (n=55)
    const stats = [
        { label: 'Levantamientos Totales', value: '55', change: 'Q3 2025 - Q1 2026', icon: MapPin, color: colors.acero },
        { label: 'Precisión Q1 2026', value: '98.5%', change: '+12.5% vs Q3', icon: Target, color: colors.jade },
        { label: 'Proyectos Sin Errores', value: '51', change: '92.7% del total', icon: ShieldCheck, color: colors.cerceta },
        { label: 'Ingenieros Clave', value: '3', change: 'Líderes de Campo', icon: Users, color: colors.marino },
    ];

    // Datos históricos con desglose de ingenieros principales
    const historicalData = [
        {
            period: 'Q3 2025',
            count: 28,
            precision: 86,
            errores: 14,
            incidencias: 6,
            lideres: ['Miguel Ángel M.', 'Daniel Thayen'],
            distribucion: [
                { name: 'Miguel Ángel', proyectos: 15 },
                { name: 'Daniel Thayen', proyectos: 12 },
                { name: 'Danny Martínez', proyectos: 5 }
            ]
        },
        {
            period: 'Q4 2025',
            count: 20,
            precision: 92,
            errores: 8,
            incidencias: 2,
            lideres: ['Daniel Thayen', 'Danny Martínez'],
            distribucion: [
                { name: 'Miguel Ángel', proyectos: 8 },
                { name: 'Daniel Thayen', proyectos: 11 },
                { name: 'Danny Martínez', proyectos: 10 }
            ]
        },
        {
            period: 'Q1 2026',
            count: 7,
            precision: 98.5,
            errores: 1.5,
            incidencias: 0,
            lideres: ['Danny Martínez', 'Miguel Ángel M.'],
            distribucion: [
                { name: 'Miguel Ángel', proyectos: 3 },
                { name: 'Daniel Thayen', proyectos: 3 },
                { name: 'Danny Martínez', proyectos: 6 }
            ]
        },
    ];

    // Datos consolidados de ingenieros para gráfico de barras
    const engineerPerformance = [
        { name: 'Miguel Ángel M.', levantamientos: 26, especialidad: 'Civil/Estructural' },
        { name: 'Daniel Thayen', levantamientos: 26, especialidad: 'Civil/Eléctrico' },
        { name: 'Danny Martínez', levantamientos: 21, especialidad: 'Eléctrico' },
    ];

    return (
        <div className="min-h-screen bg-[#F2F4F5] p-4 md:p-8 font-sans text-slate-900">
            {/* Encabezado Ejecutivo */}
            <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
                <div>
                    <div className="flex items-center gap-2 mb-2 font-semibold tracking-wider text-xs uppercase" style={{ color: colors.jade }}>
                        <span className="w-8 h-1 rounded-full" style={{ backgroundColor: colors.jade }}></span>
                        Reporte de Calidad de Ingeniería
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight" style={{ color: colors.acero }}>Avance de Levantamientos FV</h1>
                    <p className="text-slate-500 mt-2 text-lg font-medium text-opacity-80">Análisis de precisión técnica y desempeño de ingenieros en campo.</p>
                </div>
                <div className="flex items-center gap-4 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="text-right">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Estado de Datos</p>
                        <p className="text-sm font-bold italic" style={{ color: colors.cerceta }}>Verificados (n=55)</p>
                    </div>
                    <div className="h-10 w-px bg-slate-100"></div>
                    <Calendar style={{ color: colors.gris }} size={24} />
                </div>
            </header>

            {/* Tarjetas de Indicadores Clave */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:translate-y-[-4px] transition-all duration-300 group">
                        <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-black/5"
                            style={{ backgroundColor: stat.color }}
                        >
                            <stat.icon size={22} />
                        </div>
                        <h3 className="text-slate-500 text-sm font-semibold">{stat.label}</h3>
                        <div className="flex items-baseline gap-2 mt-1">
                            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                            {stat.change && <span className="text-[10px] font-bold" style={{ color: colors.jade }}>{stat.change}</span>}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Gráfico de Evolución de Precisión */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                        <div>
                            <h2 className="text-xl font-bold" style={{ color: colors.acero }}>Evolución de Precisión Técnica</h2>
                            <p className="text-sm text-slate-400">Fiabilidad acumulada por periodo analizado.</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold bg-slate-50 p-2 rounded-xl">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.jade }}></div>
                                <span className="text-slate-600">Precisión (%)</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={colors.jade} stopOpacity={0.15} />
                                        <stop offset="95%" stopColor={colors.jade} stopOpacity={0.01} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: colors.gris, fontSize: 12, fontWeight: 600 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.gris, fontSize: 12 }} domain={[0, 100]} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Area type="monotone" dataKey="precision" name="Precisión" stroke={colors.jade} strokeWidth={4} fill="url(#colorArea)" dot={{ r: 6, fill: colors.jade, strokeWidth: 3, stroke: '#fff' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Participación de Ingenieros Clave */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                    <h2 className="text-xl font-bold mb-2" style={{ color: colors.acero }}>Ingenieros Líderes</h2>
                    <p className="text-sm text-slate-400 mb-6">Total de levantamientos realizados (Consolidado).</p>
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={engineerPerformance} margin={{ left: -10, right: 20 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: colors.acero }} width={100} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                                <Bar dataKey="levantamientos" radius={[0, 10, 10, 0]} barSize={24}>
                                    {engineerPerformance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? colors.jade : index === 1 ? colors.cerceta : colors.marino} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-400">MAYOR VOLUMEN:</span>
                            <span style={{ color: colors.jade }}>MIGUEL ÁNGEL / THAYEN</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Tabla Comparativa Detallada */}
                <div className="lg:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold" style={{ color: colors.acero }}>Control de Calidad por Trimestre e Ingenieros</h2>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-slate-50 text-[10px] font-bold rounded-full text-slate-400 border border-slate-100">DATOS ACTUALIZADOS 27 ABRIL</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left border-b border-slate-50 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    <th className="pb-4 px-4 font-bold">Periodo</th>
                                    <th className="pb-4 px-4">Ingenieros Involucrados</th>
                                    <th className="pb-4 px-4 text-center">Proyectos</th>
                                    <th className="pb-4 px-4 text-center">Incidencias</th>
                                    <th className="pb-4 px-4 text-right">Calidad Promedio</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {historicalData.map((row, i) => (
                                    <tr key={i} className="group hover:bg-slate-50/50 transition-all">
                                        <td className="py-6 px-4">
                                            <p className="font-bold text-slate-800">{row.period}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Levantamientos Técnicos</p>
                                        </td>
                                        <td className="py-6 px-4">
                                            <div className="flex flex-wrap gap-2">
                                                {row.lideres.map((lider, idx) => (
                                                    <span key={idx} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold border border-slate-100 bg-white shadow-sm text-slate-600">
                                                        <UserCheck size={12} style={{ color: colors.jade }} />
                                                        {lider}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="py-6 px-4 text-center">
                                            <span className="text-lg font-black text-slate-700">{row.count}</span>
                                        </td>
                                        <td className="py-6 px-4 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${row.incidencias === 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                                                }`}>
                                                {row.incidencias === 0 ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                                                {row.incidencias === 0 ? 'Limpio' : `${row.incidencias} Reg.`}
                                            </span>
                                        </td>
                                        <td className="py-6 px-4 text-right">
                                            <div className="flex items-center justify-end gap-3 font-black" style={{ color: colors.jade }}>
                                                {row.precision}%
                                                <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                                                    <div
                                                        className="h-full rounded-full transition-all duration-1000"
                                                        style={{ width: `${row.precision}%`, backgroundColor: colors.jade }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <footer className="mt-12 text-center text-slate-400 text-xs font-bold border-t border-slate-100 pt-8 flex flex-col md:flex-row items-center justify-center gap-4 uppercase tracking-tighter">
                <div className="flex items-center gap-2">
                    <History size={14} /> Reporte Histórico de Calidad
                </div>
                <span className="hidden md:block w-1 h-1 bg-slate-300 rounded-full"></span>
                <div className="flex items-center gap-2" style={{ color: colors.acero }}>
                    <Users size={14} /> Equipo: Miguel Ángel M., Thayen B., Danny M.
                </div>
                <span className="hidden md:block w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="italic">Ingeniería &amp; Diseño Fotovoltaico Enlight</span>
            </footer>
        </div>
    );
};

export default App;
