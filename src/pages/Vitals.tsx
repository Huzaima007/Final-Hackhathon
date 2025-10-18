import { VitalsTracker } from "@/components/VitalsTracker";

export default function Vitals() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Track Vitals</h1>
        <p className="text-muted-foreground">Record your daily health measurements</p>
      </div>

      <VitalsTracker />
    </div>
  );
}
