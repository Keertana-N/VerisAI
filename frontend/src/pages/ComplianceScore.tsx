import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GlassPanel } from "@/components/GlassPanel";
import { ComplianceGauge } from "@/components/ComplianceGauge";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft,
  Upload,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  FileSpreadsheet,
  Receipt,
  Wallet,
  Lightbulb
} from "lucide-react";

const ComplianceScore = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const risks = [
    { id: 1, title: "Missing HSN codes in 3 invoices", severity: "high", status: "open" },
    { id: 2, title: "TDS rate mismatch on vendor payments", severity: "medium", status: "open" },
    { id: 3, title: "Late filing penalty risk - GSTR-3B", severity: "high", status: "open" },
    { id: 4, title: "ITC claim exceeds 2B limit", severity: "low", status: "resolved" },
  ];

  const recommendations = [
    "Update HSN codes for service invoices to 8-digit format",
    "Verify TDS section applicability for contractor payments",
    "File GSTR-3B before 20th to avoid late fees",
    "Reconcile ITC claims with GSTR-2B before filing",
  ];

  const uploadOptions = [
    { id: "invoice", label: "Invoices", icon: Receipt },
    { id: "payslip", label: "Payslips", icon: Wallet },
    { id: "gstr", label: "GST Returns", icon: FileText },
    { id: "excel", label: "Transaction Sheets", icon: FileSpreadsheet },
  ];

  const handleUpload = (type: string) => {
    setUploadedFiles([...uploadedFiles, type]);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => navigate(-1)}
          className="shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-orbitron font-bold">
            <span className="text-primary text-glow">Compliance</span> Score
          </h1>
          <p className="text-muted-foreground">
            Real-time compliance analysis and risk assessment
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Gauge */}
        <GlassPanel className="flex flex-col items-center justify-center py-8 lg:col-span-1">
          <ComplianceGauge score={87} />
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Based on 124 analyzed documents
            </p>
            <p className="text-xs text-primary mt-1">
              Last updated: 2 minutes ago
            </p>
          </div>
        </GlassPanel>

        {/* Risk Table */}
        <GlassPanel className="lg:col-span-2">
          <h3 className="font-orbitron font-semibold text-lg mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            Compliance Risks
          </h3>
          
          <div className="space-y-3">
            {risks.map((risk) => (
              <div 
                key={risk.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-border/30 hover:border-primary/30 transition-all"
              >
                {risk.status === "resolved" ? (
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                ) : risk.severity === "high" ? (
                  <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0" />
                )}
                
                <div className="flex-1">
                  <p className={`text-sm ${risk.status === "resolved" ? "text-muted-foreground line-through" : ""}`}>
                    {risk.title}
                  </p>
                </div>
                
                <span className={`text-xs px-2 py-1 rounded-full ${
                  risk.severity === "high" 
                    ? "bg-red-500/20 text-red-400" 
                    : risk.severity === "medium"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-green-500/20 text-green-400"
                }`}>
                  {risk.severity}
                </span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      {/* Upload Section */}
      <GlassPanel>
        <h3 className="font-orbitron font-semibold text-lg mb-4 flex items-center gap-2">
          <Upload className="w-5 h-5 text-primary" />
          Upload Documents for Analysis
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {uploadOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleUpload(option.id)}
              className={`p-6 rounded-xl border-2 border-dashed transition-all flex flex-col items-center gap-3 ${
                uploadedFiles.includes(option.id)
                  ? "border-green-500/50 bg-green-500/10"
                  : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              <option.icon className={`w-8 h-8 ${
                uploadedFiles.includes(option.id) ? "text-green-400" : "text-muted-foreground"
              }`} />
              <span className="text-sm font-medium">{option.label}</span>
              {uploadedFiles.includes(option.id) && (
                <CheckCircle className="w-4 h-4 text-green-400" />
              )}
            </button>
          ))}
        </div>
      </GlassPanel>

      {/* Recommendations */}
      <GlassPanel className="border-l-4 border-l-primary">
        <h3 className="font-orbitron font-semibold text-lg mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" />
          Recommended Actions
        </h3>
        
        <ul className="space-y-3">
          {recommendations.map((rec, index) => (
            <li 
              key={index}
              className="flex items-start gap-3 text-sm text-muted-foreground"
            >
              <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs shrink-0 mt-0.5">
                {index + 1}
              </span>
              {rec}
            </li>
          ))}
        </ul>
      </GlassPanel>
    </div>
  );
};

export default ComplianceScore;
