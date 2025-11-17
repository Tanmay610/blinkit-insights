-- Create function to update timestamps (if not exists)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create sales_data table for Blinkit grocery sales
CREATE TABLE public.sales_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  item_identifier TEXT NOT NULL,
  item_weight DECIMAL(10,2),
  item_fat_content TEXT,
  item_visibility DECIMAL(10,6),
  item_type TEXT NOT NULL,
  item_mrp DECIMAL(10,2) NOT NULL,
  outlet_identifier TEXT NOT NULL,
  outlet_establishment_year INTEGER,
  outlet_size TEXT,
  outlet_location_type TEXT,
  outlet_type TEXT NOT NULL,
  item_outlet_sales DECIMAL(10,2) NOT NULL,
  rating DECIMAL(3,2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.sales_data ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users to read all sales data
CREATE POLICY "Users can view all sales data" 
ON public.sales_data 
FOR SELECT 
TO authenticated
USING (true);

-- Create policy for authenticated users to insert sales data
CREATE POLICY "Users can insert sales data" 
ON public.sales_data 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX idx_sales_item_type ON public.sales_data(item_type);
CREATE INDEX idx_sales_outlet_type ON public.sales_data(outlet_type);
CREATE INDEX idx_sales_outlet_location ON public.sales_data(outlet_location_type);
CREATE INDEX idx_sales_mrp ON public.sales_data(item_mrp);
CREATE INDEX idx_sales_rating ON public.sales_data(rating);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_sales_data_updated_at
BEFORE UPDATE ON public.sales_data
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.sales_data (
  item_identifier, item_weight, item_fat_content, item_visibility, 
  item_type, item_mrp, outlet_identifier, outlet_establishment_year,
  outlet_size, outlet_location_type, outlet_type, item_outlet_sales, rating
) VALUES
  ('FD001', 8.50, 'Low Fat', 0.016047, 'Fruits and Vegetables', 142.50, 'OUT019', 1998, 'High', 'Tier 3', 'Supermarket Type1', 3735.14, 4.2),
  ('FD002', 5.92, 'Regular', 0.019278, 'Snack Foods', 187.86, 'OUT013', 1987, 'High', 'Tier 3', 'Supermarket Type1', 4519.23, 4.5),
  ('NC001', 17.50, NULL, 0.016760, 'Household', 53.88, 'OUT018', 2009, 'Medium', 'Tier 3', 'Supermarket Type2', 1547.98, 3.8),
  ('FD003', 19.20, 'Regular', 0.000000, 'Frozen Foods', 51.40, 'OUT013', 1987, 'High', 'Tier 3', 'Supermarket Type1', 2097.27, 4.1),
  ('FD004', 8.93, 'Low Fat', 0.000000, 'Dairy', 229.80, 'OUT027', 1985, 'Medium', 'Tier 3', 'Supermarket Type3', 2654.68, 4.3),
  ('FD005', 10.40, 'Regular', 0.095318, 'Baking Goods', 45.99, 'OUT046', 1997, 'Small', 'Tier 1', 'Grocery Store', 732.38, 3.9),
  ('DR001', 16.80, NULL, 0.016687, 'Soft Drinks', 144.00, 'OUT049', 1999, 'Medium', 'Tier 1', 'Supermarket Type1', 994.71, 4.0),
  ('FD006', 21.30, 'Regular', 0.028140, 'Fruits and Vegetables', 180.50, 'OUT017', 2007, 'Small', 'Tier 2', 'Supermarket Type1', 1526.22, 4.4),
  ('NC002', 6.80, NULL, 0.034127, 'Breakfast', 235.00, 'OUT045', 2002, 'Small', 'Tier 2', 'Grocery Store', 2778.42, 4.6),
  ('FD007', 8.10, 'Low Fat', 0.048088, 'Snack Foods', 49.30, 'OUT035', 2004, 'Small', 'Tier 2', 'Supermarket Type1', 556.60, 3.7),
  ('FD008', 18.80, 'Regular', 0.069760, 'Dairy', 183.20, 'OUT027', 1985, 'Medium', 'Tier 3', 'Supermarket Type3', 2654.68, 4.2),
  ('DR002', 11.50, NULL, 0.045211, 'Hard Drinks', 59.60, 'OUT013', 1987, 'High', 'Tier 3', 'Supermarket Type1', 556.12, 3.5),
  ('FD009', 14.60, 'Low Fat', 0.112340, 'Meat', 210.50, 'OUT018', 2009, 'Medium', 'Tier 3', 'Supermarket Type2', 2820.43, 4.7),
  ('FD010', 7.20, 'Regular', 0.098765, 'Seafood', 128.90, 'OUT046', 1997, 'Small', 'Tier 1', 'Grocery Store', 1245.30, 4.0),
  ('NC003', 9.50, NULL, 0.067890, 'Canned', 78.40, 'OUT049', 1999, 'Medium', 'Tier 1', 'Supermarket Type1', 967.82, 3.9),
  ('FD011', 12.30, 'Low Fat', 0.054321, 'Frozen Foods', 199.00, 'OUT017', 2007, 'Small', 'Tier 2', 'Supermarket Type1', 1678.90, 4.3),
  ('DR003', 15.70, NULL, 0.076543, 'Soft Drinks', 88.50, 'OUT045', 2002, 'Small', 'Tier 2', 'Grocery Store', 1123.45, 4.1),
  ('FD012', 13.90, 'Regular', 0.043210, 'Fruits and Vegetables', 165.30, 'OUT035', 2004, 'Small', 'Tier 2', 'Supermarket Type1', 1890.76, 4.5),
  ('FD013', 20.50, 'Low Fat', 0.089012, 'Breads', 95.20, 'OUT013', 1987, 'High', 'Tier 3', 'Supermarket Type1', 1456.89, 4.0),
  ('NC004', 6.30, NULL, 0.012345, 'Health and Hygiene', 156.70, 'OUT027', 1985, 'Medium', 'Tier 3', 'Supermarket Type3', 2234.56, 3.8);