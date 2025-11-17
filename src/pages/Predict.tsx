import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TrendingUp, RotateCcw } from "lucide-react";

const Predict = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    itemType: "",
    itemMRP: "",
    outletType: "",
    itemVisibility: "",
    itemWeight: "",
    outletSize: "",
    outletLocation: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call to Flask backend
    // Replace with actual fetch to your Flask endpoint: /predict_sales
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Mock prediction result
      const mockPrediction = Math.random() * 5000 + 1000;
      setPrediction(mockPrediction);

      toast({
        title: "🎯 Prediction Generated!",
        description: "Your sales prediction is ready",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate prediction. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      itemType: "",
      itemMRP: "",
      outletType: "",
      itemVisibility: "",
      itemWeight: "",
      outletSize: "",
      outletLocation: "",
    });
    setPrediction(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center animate-slide-up">
            <h1 className="text-4xl font-bold mb-2">Sales Predictor</h1>
            <p className="text-muted-foreground">
              Use our ML model to predict sales based on product parameters
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Card */}
            <Card className="p-6 animate-fade-in">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="itemType">Item Type</Label>
                    <Select
                      value={formData.itemType}
                      onValueChange={(value) => setFormData({ ...formData, itemType: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select item type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fruits">Fruits & Vegetables</SelectItem>
                        <SelectItem value="snacks">Snacks</SelectItem>
                        <SelectItem value="household">Household</SelectItem>
                        <SelectItem value="frozen">Frozen Foods</SelectItem>
                        <SelectItem value="dairy">Dairy</SelectItem>
                        <SelectItem value="beverages">Beverages</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="itemMRP">Item MRP (₹)</Label>
                    <Input
                      id="itemMRP"
                      type="number"
                      placeholder="e.g., 150"
                      value={formData.itemMRP}
                      onChange={(e) => setFormData({ ...formData, itemMRP: e.target.value })}
                      required
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="outletType">Outlet Type</Label>
                    <Select
                      value={formData.outletType}
                      onValueChange={(value) => setFormData({ ...formData, outletType: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select outlet type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grocery">Grocery Store</SelectItem>
                        <SelectItem value="supermarket1">Supermarket Type 1</SelectItem>
                        <SelectItem value="supermarket2">Supermarket Type 2</SelectItem>
                        <SelectItem value="supermarket3">Supermarket Type 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="itemVisibility">Item Visibility (0-1)</Label>
                    <Input
                      id="itemVisibility"
                      type="number"
                      step="0.01"
                      min="0"
                      max="1"
                      placeholder="e.g., 0.05"
                      value={formData.itemVisibility}
                      onChange={(e) => setFormData({ ...formData, itemVisibility: e.target.value })}
                      required
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="itemWeight">Item Weight (kg)</Label>
                    <Input
                      id="itemWeight"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 2.5"
                      value={formData.itemWeight}
                      onChange={(e) => setFormData({ ...formData, itemWeight: e.target.value })}
                      required
                      className="rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="outletSize">Outlet Size</Label>
                    <Select
                      value={formData.outletSize}
                      onValueChange={(value) => setFormData({ ...formData, outletSize: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select outlet size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="outletLocation">Outlet Location</Label>
                    <Select
                      value={formData.outletLocation}
                      onValueChange={(value) => setFormData({ ...formData, outletLocation: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select location tier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tier1">Tier 1</SelectItem>
                        <SelectItem value="tier2">Tier 2</SelectItem>
                        <SelectItem value="tier3">Tier 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary/90"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Predicting...
                      </>
                    ) : (
                      <>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Predict Sales
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={loading}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Card>

            {/* Result Card */}
            <div className="space-y-6">
              <Card className="p-6 animate-fade-in bg-gradient-to-br from-primary/5 to-secondary/5">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Prediction Result
                </h3>
                {prediction === null ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📊</div>
                    <p className="text-muted-foreground">
                      Fill the form and click "Predict Sales" to get your sales forecast
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-12 animate-slide-up">
                    <div className="text-5xl font-bold text-primary mb-4">
                      ₹{prediction.toFixed(2)}
                    </div>
                    <p className="text-lg text-muted-foreground mb-6">Predicted Sales</p>
                    <div className="p-4 bg-primary/10 rounded-xl">
                      <p className="text-sm text-muted-foreground">
                        This prediction is based on historical Blinkit sales data and machine learning analysis
                      </p>
                    </div>
                  </div>
                )}
              </Card>

              {/* Info Card */}
              <Card className="p-6 animate-fade-in">
                <h4 className="font-semibold mb-2">How it works</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Machine learning model trained on Blinkit data</li>
                  <li>✓ Analyzes product and outlet characteristics</li>
                  <li>✓ Predicts expected sales value</li>
                  <li>✓ Helps in inventory and planning decisions</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predict;
