import { useState } from "react";
import { Heart, Activity, Thermometer, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { medicalApi, type VitalSigns } from "@/services/medicalApi";

export const VitalsTracker = () => {
  const [vitals, setVitals] = useState<VitalSigns>({
    bloodPressure: "",
    heartRate: undefined,
    temperature: undefined,
    oxygenSaturation: undefined,
  });
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      // Replace 'demo-patient-id' with actual patient ID from authentication
      await medicalApi.submitVitals('demo-patient-id', vitals);
      toast({
        title: "Vitals Saved",
        description: "Your vital signs have been recorded successfully",
      });
      setVitals({
        bloodPressure: "",
        heartRate: undefined,
        temperature: undefined,
        oxygenSaturation: undefined,
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Please check your medical API configuration",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-secondary" />
          Track Vital Signs
        </CardTitle>
        <CardDescription>
          Record your daily health measurements
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bp" className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                Blood Pressure
              </Label>
              <Input
                id="bp"
                placeholder="120/80"
                value={vitals.bloodPressure}
                onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hr" className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-secondary" />
                Heart Rate (bpm)
              </Label>
              <Input
                id="hr"
                type="number"
                placeholder="72"
                value={vitals.heartRate || ""}
                onChange={(e) => setVitals({ ...vitals, heartRate: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="temp" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-destructive" />
                Temperature (°F)
              </Label>
              <Input
                id="temp"
                type="number"
                step="0.1"
                placeholder="98.6"
                value={vitals.temperature || ""}
                onChange={(e) => setVitals({ ...vitals, temperature: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="o2" className="flex items-center gap-2">
                <Droplet className="h-4 w-4 text-accent" />
                Oxygen Saturation (%)
              </Label>
              <Input
                id="o2"
                type="number"
                placeholder="98"
                value={vitals.oxygenSaturation || ""}
                onChange={(e) => setVitals({ ...vitals, oxygenSaturation: Number(e.target.value) })}
              />
            </div>
          </div>

          <Button type="submit" disabled={isSaving} className="w-full">
            {isSaving ? "Saving..." : "Save Vitals"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
