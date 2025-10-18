import { Heart, Brain, Activity } from "lucide-react";
import { HealthDashboard } from "@/components/HealthDashboard";
import { ReportAnalyzer } from "@/components/ReportAnalyzer";
import { VitalsTracker } from "@/components/VitalsTracker";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">HealthMate</h1>
              <p className="text-sm text-muted-foreground">Your Personal Health Assistant</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Dashboard Stats */}
          <HealthDashboard />

          {/* Main Features Tabs */}
          <Tabs defaultValue="vitals" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
              <TabsTrigger value="vitals" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Track Vitals
              </TabsTrigger>
              <TabsTrigger value="analysis" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                AI Analysis
              </TabsTrigger>
            </TabsList>

            <TabsContent value="vitals" className="mt-6">
              <VitalsTracker />
            </TabsContent>

            <TabsContent value="analysis" className="mt-6">
              <ReportAnalyzer />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Index;
