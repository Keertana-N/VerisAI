import { useNavigate } from "react-router-dom";
import { GlassPanel } from "@/components/GlassPanel";
import { Button } from "@/components/ui/button";
import { 
  Receipt, 
  FileCheck, 
  ArrowLeftRight, 
  FileSpreadsheet,
  Truck,
  ArrowRight,
  ChevronLeft
} from "lucide-react";

const IndirectTaxes = () => {
  const navigate = useNavigate();

  const modules = [
    {
      id: "invoice",
      title: "GST Invoice Validation",
      description: "Validate invoice format, HSN codes, and tax calculations",
      icon: Receipt,
    },
    {
      id: "outward",
      title: "GST Outward Supply Check",
      description: "Verify outward supply declarations and GSTR-1 compliance",
      icon: FileCheck,
    },
    {
      id: "itc",
      title: "Input Tax Credit Matching",
      description: "Match ITC claims with supplier GSTR-2A/2B data",
      icon: ArrowLeftRight,
    },
    {
      id: "filing",
      title: "GST Filing Support",
      description: "Automated GSTR-1, GSTR-3B preparation and validation",
      icon: FileSpreadsheet,
    },
    {
      id: "eway",
      title: "E-way Bill Risk Check",
      description: "Validate e-way bill compliance and identify risks",
      icon: Truck,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => navigate("/dashboard")}
          className="shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-orbitron font-bold">
            <span className="text-primary text-glow">Indirect</span> Taxes
          </h1>
          <p className="text-muted-foreground">
            GST compliance, invoice validation, and ITC matching
          </p>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <GlassPanel 
            key={module.id}
            hover3d
            neonBorder
            className="cursor-pointer group animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
          >
            <div 
              className="flex flex-col h-full"
              onClick={() => navigate("/compliance-score")}
            >
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-all w-fit mb-4">
                <module.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="font-orbitron font-semibold text-lg group-hover:text-primary transition-colors mb-2">
                {module.title}
              </h3>
              <p className="text-sm text-muted-foreground flex-1">
                {module.description}
              </p>
              
              <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Analyze</span>
                <ArrowRight className="w-5 h-5 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Info Panel */}
      <GlassPanel className="border-l-4 border-l-accent">
        <div className="flex items-start gap-4">
          <Receipt className="w-6 h-6 text-accent shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">GST Compliance Engine</h4>
            <p className="text-sm text-muted-foreground">
              VERIS AI continuously monitors your GST transactions, validates invoices against 
              GSTN rules, and ensures ITC claims are matched with supplier data. Automated 
              alerts for filing deadlines and compliance risks.
            </p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
};

export default IndirectTaxes;
