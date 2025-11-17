import { useState } from "react";
import MetricCard from "@/components/MetricCard";
import { Card } from "@/components/ui/card";
import { DollarSign, Star, Store, Package } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ScatterChart, Scatter } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useSalesData } from "@/hooks/useSalesData";

const Dashboard = () => {
  const [filter, setFilter] = useState("all");
  const { loading, metrics, salesByType, outletTypes, salesTrend, ratingData } = useSalesData(filter);

  const COLORS = ["hsl(var(--primary))", "hsl(var(--blinkit-yellow))", "hsl(var(--blinkit-green-light))", "hsl(var(--accent))"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="animate-slide-up">
          <h1 className="text-4xl font-bold mb-2">Sales Dashboard</h1>
          <p className="text-muted-foreground">Real-time Blinkit grocery sales performance</p>
        </div>

        {/* Filters */}
        <div className="flex gap-4 animate-fade-in">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Outlets</SelectItem>
              <SelectItem value="tier1">Tier 1 Cities</SelectItem>
              <SelectItem value="tier2">Tier 2 Cities</SelectItem>
              <SelectItem value="tier3">Tier 3 Cities</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Metrics Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Sales"
              value={`$${(metrics.totalSales / 1000).toFixed(1)}K`}
              icon={DollarSign}
              trend="📊 Live data"
              colorClass="text-primary"
            />
            <MetricCard
              title="Average Rating"
              value={metrics.averageRating}
              icon={Star}
              trend="⭐ Customer feedback"
              colorClass="text-blinkit-yellow"
            />
            <MetricCard
              title="Number of Outlets"
              value={metrics.outlets.toString()}
              icon={Store}
              trend="Across all tiers"
              colorClass="text-primary"
            />
            <MetricCard
              title="Top Category"
              value={metrics.topCategory}
              icon={Package}
              trend="Best performing"
              colorClass="text-blinkit-green-light"
            />
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart - Sales by Item Type */}
          <Card className="p-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4">Sales by Item Type</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesByType}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} fontSize={12} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Pie Chart - Outlet Type Distribution */}
          <Card className="p-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4">Outlet Type Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={outletTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {outletTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Line Chart - Sales vs MRP */}
          <Card className="p-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4">Sales vs MRP Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="mrp" label={{ value: 'MRP', position: 'insideBottom', offset: -5 }} />
                <YAxis label={{ value: 'Sales', angle: -90, position: 'insideLeft' }} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Scatter Chart - MRP vs Rating */}
          <Card className="p-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4">MRP vs Rating Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="mrp" name="MRP" label={{ value: 'MRP', position: 'insideBottom', offset: -5 }} />
                <YAxis dataKey="rating" name="Rating" label={{ value: 'Rating', angle: -90, position: 'insideLeft' }} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Scatter name="Products" data={ratingData} fill="hsl(var(--blinkit-yellow))" />
              </ScatterChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
