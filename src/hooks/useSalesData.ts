import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface SalesData {
  id: string;
  item_identifier: string;
  item_weight: number | null;
  item_fat_content: string | null;
  item_visibility: number | null;
  item_type: string;
  item_mrp: number;
  outlet_identifier: string;
  outlet_establishment_year: number | null;
  outlet_size: string | null;
  outlet_location_type: string | null;
  outlet_type: string;
  item_outlet_sales: number;
  rating: number | null;
}

export const useSalesData = (filter: string = "all") => {
  const [data, setData] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchSalesData();
  }, [filter]);

  const fetchSalesData = async () => {
    try {
      setLoading(true);
      let query = supabase.from("sales_data").select("*");

      // Apply filters based on outlet location type
      if (filter !== "all") {
        const tierMap: Record<string, string> = {
          tier1: "Tier 1",
          tier2: "Tier 2",
          tier3: "Tier 3",
        };
        query = query.eq("outlet_location_type", tierMap[filter]);
      }

      const { data: salesData, error } = await query;

      if (error) throw error;

      setData(salesData || []);
    } catch (error: any) {
      toast({
        title: "Error fetching sales data",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Calculate metrics from real data
  const metrics = {
    totalSales: data.reduce((sum, item) => sum + Number(item.item_outlet_sales), 0),
    averageRating: data.length > 0 
      ? (data.reduce((sum, item) => sum + (Number(item.rating) || 0), 0) / data.length).toFixed(1)
      : "0",
    outlets: new Set(data.map(item => item.outlet_identifier)).size,
    topCategory: getTopCategory(),
  };

  function getTopCategory() {
    const categoryMap: Record<string, number> = {};
    data.forEach(item => {
      categoryMap[item.item_type] = (categoryMap[item.item_type] || 0) + Number(item.item_outlet_sales);
    });
    
    const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];
    return topCategory ? topCategory[0] : "N/A";
  }

  // Aggregate data for charts
  const salesByType = Object.entries(
    data.reduce((acc, item) => {
      acc[item.item_type] = (acc[item.item_type] || 0) + Number(item.item_outlet_sales);
      return acc;
    }, {} as Record<string, number>)
  )
    .map(([name, sales]) => ({ name, sales }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 8);

  const outletTypes = Object.entries(
    data.reduce((acc, item) => {
      acc[item.outlet_type] = (acc[item.outlet_type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  const salesTrend = data
    .map(item => ({
      mrp: Number(item.item_mrp),
      sales: Number(item.item_outlet_sales),
    }))
    .sort((a, b) => a.mrp - b.mrp)
    .slice(0, 50);

  const ratingData = data
    .filter(item => item.rating)
    .map(item => ({
      mrp: Number(item.item_mrp),
      rating: Number(item.rating),
    }))
    .slice(0, 50);

  return {
    data,
    loading,
    metrics,
    salesByType,
    outletTypes,
    salesTrend,
    ratingData,
    refetch: fetchSalesData,
  };
};
