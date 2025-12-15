import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calculator } from "lucide-react";

const servicePrices: Record<string, { label: string; price: number }> = {
  residential: { label: "Residential Junk Removal", price: 150 },
  commercial: { label: "Commercial Junk Removal", price: 250 },
  construction: { label: "Construction Junk Removal", price: 300 },
  garage: { label: "Garage Cleanout", price: 200 },
};

const addOns: Array<{ id: string; label: string; price: number }> = [
  { id: "none", label: "None", price: 0 },
  { id: "same-day", label: "Same-Day Service", price: 100 },
  { id: "weekend", label: "Weekend Service", price: 75 },
  { id: "appliance", label: "Appliance Removal (per item)", price: 50 },
  { id: "hazmat", label: "Hazardous Material Handling", price: 150 },
  { id: "recycling", label: "Eco-Friendly Recycling", price: 25 },
  { id: "sweeping", label: "Floor Sweeping & Cleanup", price: 75 },
  { id: "dumpster", label: "Dumpster Rental", price: 200 },
];

const PricingCalculator = () => {
  const [selectedService, setSelectedService] = useState("residential");
  const [selectedAddOn, setSelectedAddOn] = useState("none");

  const calculatePrice = () => {
    const basePrice = servicePrices[selectedService]?.price || 0;
    const addOnPrice = addOns.find((a) => a.id === selectedAddOn)?.price || 0;
    return basePrice + addOnPrice;
  };

  const serviceName = servicePrices[selectedService]?.label || "";
  const addOnName = addOns.find((a) => a.id === selectedAddOn)?.label || "";

  return (
    <section id="pricing" className="py-24 bg-gradient-dark scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            <span className="text-neon">Pricing</span> Calculator
          </h2>
          <p className="text-xl text-muted-foreground">
            Get an instant estimate for your junk removal needs
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-2 border-neon/30 shadow-lg">
            <CardHeader className="bg-gradient-neon bg-opacity-10">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Calculator className="w-6 h-6 text-neon" />
                Estimate Your Service
              </CardTitle>
              <CardDescription>
                Select your service type and additional options to see the estimated price
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="space-y-8">
                {/* Service Type Selection */}
                <div className="space-y-3">
                  <label className="text-lg font-bold text-foreground block">
                    Service Type
                  </label>
                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger className="w-full border-border focus:border-neon">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(servicePrices).map(([key, { label, price }]) => (
                        <SelectItem key={key} value={key}>
                          {label} - ${price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Options Selection */}
                <div className="space-y-3">
                  <label className="text-lg font-bold text-foreground block">
                    Additional Options
                  </label>
                  <Select value={selectedAddOn} onValueChange={setSelectedAddOn}>
                    <SelectTrigger className="w-full border-border focus:border-neon">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {addOns.map((addon) => (
                        <SelectItem key={addon.id} value={addon.id}>
                          {addon.label} {addon.price > 0 ? `+$${addon.price}` : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Display */}
                <div className="bg-gradient-neon bg-opacity-20 border border-neon/30 rounded-lg p-6 mt-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-neon/20">
                      <span className="text-foreground">{serviceName}</span>
                      <span className="text-neon font-bold">${servicePrices[selectedService]?.price || 0}</span>
                    </div>
                    {selectedAddOn !== "none" && (
                      <div className="flex justify-between items-center pb-4 border-b border-neon/20">
                        <span className="text-foreground">{addOnName}</span>
                        <span className="text-neon font-bold">+${addOns.find((a) => a.id === selectedAddOn)?.price || 0}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-xl font-bold text-foreground">
                        Estimated Total:
                      </span>
                      <span className="text-4xl font-black text-neon">
                        ${calculatePrice()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PricingCalculator;
