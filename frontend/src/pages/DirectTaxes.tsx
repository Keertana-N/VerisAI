import { useNavigate } from "react-router-dom";
import { GlassPanel } from "@/components/GlassPanel";
import { Button } from "@/components/ui/button";
import { 
  Wallet, 
  Calculator, 
  FileText, 
  ClipboardCheck,
  ArrowRight,
  ChevronLeft
} from "lucide-react";

const DirectTaxes = () => {
  const navigate = useNavigate();

  const modules = [
    {
      id: "salary",
      title: "Salary Payslip Compliance",
      description: "Validate payslip structure, deductions, and statutory compliance",
      icon: Wallet,
    },
    {
      id: "income-tax",
      title: "Income Tax Calculation",
      description: "Calculate income tax liability under old and new regimes",
      icon: Calculator,
    },
    {
      id: "tds",
      title: "TDS Deduction Validation",
      description: "Verify TDS deductions and rate applicability",
      icon: FileText,
    },
    {
      id: "assessment",
      title: "Return & Assessment",
      description: "Review return filing status and assessment proceedings",
      icon: ClipboardCheck,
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
            <span className="text-primary text-glow">Direct</span> Taxes
          </h1>
          <p className="text-muted-foreground">
            Income tax, TDS, and salary compliance modules
          </p>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <div className="flex items-start gap-4 mb-4">
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 group-hover:bg-primary/20 group-hover:neon-glow-subtle transition-all">
                  <module.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron font-semibold text-lg group-hover:text-primary transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {module.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-border/30 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Check Compliance</span>
                <ArrowRight className="w-5 h-5 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Info Panel */}
      <GlassPanel className="border-l-4 border-l-primary">
        <div className="flex items-start gap-4">
          <Calculator className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold mb-1">Direct Tax Compliance</h4>
            <p className="text-sm text-muted-foreground">
              Our AI analyzes your salary structures, income sources, and deductions to ensure 
              compliance with Income Tax Act provisions. Real-time TDS validation and 
              automated return assistance included.
            </p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
};

export default DirectTaxes;
