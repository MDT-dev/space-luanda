"use client"

import { useLanguage } from "@/lib/i18n/context"
import { FarmMonitoringCard } from "@/components/farm-monitoring-card"
import { AgronomicActionCard } from "@/components/agronomic-action-card"
import {
    getCurrentFarmStatus,
    getAgronomicActions,
    generateSoilMoistureData,
    generateCropHealthData,
} from "@/lib/farm-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts"
import { MapPin, Satellite } from "lucide-react"

export default function MonitoringPage() {
    const { t } = useLanguage()
    const farmStatus = getCurrentFarmStatus()
    const actions = getAgronomicActions()
    const soilData = generateSoilMoistureData()
    const cropData = generateCropHealthData()

    // Format data for charts
    const soilChartData = soilData.slice(-14).map((d) => ({
        date: new Date(d.date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
        }),
        surface: d.surfaceMoisture,
        root: d.rootZoneMoisture,
        temp: d.soilTemperature,
    }))

    const cropChartData = cropData.slice(-14).map((d) => ({
        date: new Date(d.date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
        }),
        ndvi: (d.ndvi * 100).toFixed(0),
        stress: d.waterStress,
        nitrogen: d.nitrogenLevel,
    }))

    const growthStageLabels = {
        vegetative: t.vegetative,
        flowering: t.flowering,
        fruiting: t.fruiting,
        harvest: t.harvest,
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-earth-50 via-white to-space-50">
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Header */}
                <div className="mb-8 space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl">
                            <Satellite className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-earth-900">{t.farmMonitoring}</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <MapPin className="w-4 h-4 text-earth-500" />
                                <p className="text-earth-600">
                                    {t.publicFarm} - {t.farmLocation}
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className="text-earth-600 max-w-3xl leading-relaxed">{t.realTimeMonitoring}</p>
                    <div className="flex items-center gap-2 text-sm text-earth-500">
                        <span>{t.lastUpdate}:</span>
                        <span className="font-medium">{new Date(farmStatus.lastUpdate).toLocaleString("pt-BR")}</span>
                    </div>
                </div>

                {/* Current Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <FarmMonitoringCard
                        title={t.surfaceMoisture}
                        value={farmStatus.soil.surfaceMoisture}
                        unit="%"
                        status={farmStatus.soil.status as "optimal" | "low" | "critical" | "excellent" | "good" | "moderate" | undefined}
                        icon="💧"
                        dataSource={t.nasaSmap}
                        trend="stable"
                    />
                    <FarmMonitoringCard
                        title={t.rootZoneMoisture}
                        value={farmStatus.soil.rootZoneMoisture}
                        unit="%"
                        status={farmStatus.soil.status as "optimal" | "low" | "critical" | "excellent" | "good" | "moderate" | undefined}
                        icon="🌱"
                        dataSource={t.nasaSmap}
                        trend="down"
                    />
                    <FarmMonitoringCard
                        title={t.soilTemperature}
                        value={farmStatus.soil.temperature}
                        unit="°C"
                        icon="🌡️"
                        dataSource={t.nasaPower}
                        trend="up"
                    />
                    <FarmMonitoringCard
                        title={t.cropHealth}
                        value={growthStageLabels[farmStatus.crop.growthStage as keyof typeof growthStageLabels]}

                        status={farmStatus.crop.health as "optimal" | "low" | "critical" | "excellent" | "good" | "moderate" | undefined}
                        icon="🌾"
                        dataSource={t.nasaSmap}
                        trend="up"
                    />
                </div>

                {/* Soil Data Chart */}
                <Card className="mb-8 border-earth-200 bg-white">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl font-bold text-earth-900">
                                {t.soilData} - {t.nasaSmap}
                            </CardTitle>
                            <Badge variant="outline" className="bg-space-500/10 text-space-700 border-space-500/20">
                                14 {t.days}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={soilChartData}>
                                <defs>
                                    <linearGradient id="colorSurface" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorRoot" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "12px" }} />
                                <YAxis
                                    stroke="#6b7280"
                                    style={{ fontSize: "12px" }}
                                    label={{
                                        value: t.percentage,
                                        angle: -90,
                                        position: "insideLeft",
                                        style: { fontSize: "12px", fill: "#6b7280" },
                                    }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "white",
                                        border: "1px solid #e5e7eb",
                                        borderRadius: "8px",
                                    }}
                                />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="surface"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorSurface)"
                                    name={t.surfaceMoisture}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="root"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorRoot)"
                                    name={t.rootZoneMoisture}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Crop Health Chart */}
                <Card className="mb-8 border-earth-200 bg-white">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl font-bold text-earth-900">
                                {t.cropData} - {t.nasaPower} + {t.nasaSmap}
                            </CardTitle>
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/20">
                                14 {t.days}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={cropChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "12px" }} />
                                <YAxis
                                    stroke="#6b7280"
                                    style={{ fontSize: "12px" }}
                                    label={{
                                        value: t.percentage,
                                        angle: -90,
                                        position: "insideLeft",
                                        style: { fontSize: "12px", fill: "#6b7280" },
                                    }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "white",
                                        border: "1px solid #e5e7eb",
                                        borderRadius: "8px",
                                    }}
                                />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="ndvi"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    dot={{ fill: "#10b981", r: 3 }}
                                    name={t.ndvi}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="stress"
                                    stroke="#f59e0b"
                                    strokeWidth={2}
                                    dot={{ fill: "#f59e0b", r: 3 }}
                                    name={t.waterStress}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="nitrogen"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    dot={{ fill: "#3b82f6", r: 3 }}
                                    name={t.nitrogenLevel}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Agronomic Actions */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg">
                            <span className="text-xl">🎯</span>
                        </div>
                        <h2 className="text-2xl font-bold text-earth-900">{t.agronomicActions}</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {actions.map((action) => (
                            <AgronomicActionCard key={action.id} action={action} />
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 pt-8 border-t border-earth-200">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-earth-600">
                        <div className="flex items-center gap-2">
                            <Satellite className="w-4 h-4" />
                            <span>{t.dataProvidedBy}: NASA POWER API + NASA SMAP</span>
                        </div>
                        <span>{t.developedFor}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
