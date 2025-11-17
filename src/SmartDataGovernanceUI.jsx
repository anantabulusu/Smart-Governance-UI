import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Progress } from "./components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/ui/table";
import { AlertCircle, CheckCircle, Shield, Eye, Clock, Download, ArrowRight, FileText } from "lucide-react";

export default function SmartDataGovernanceUI() {
  const [activeTab, setActiveTab] = useState("overview");
  const [userRole, setUserRole] = useState("viewer"); // viewer, steward, admin

  const datasets = [
    {
      name: "Customer_Accounts",
      label: "PII",
      confidence: 96,
      status: "Approved",
      retention: "3 Years",
      sensitiveFields: [
        { field: "customer_ssn", type: "SSN", sensitivity: "High", flow: ["CRM (Postgres)", "Ingest: CDC", "Landing Zone (raw)", "Classification", "Catalog -> Tagged PII", "Curated View (masked)", "Power BI"] },
        { field: "email", type: "Email", sensitivity: "Medium", flow: ["CRM (Postgres)", "Ingest: Batch", "Landing Zone", "Classification", "Catalog -> Tagged PII", "Curated View", "ML Feature Store"] }
      ]
    },
    {
      name: "Claims_Data",
      label: "PHI",
      confidence: 88,
      status: "Pending Review",
      retention: "5 Years",
      sensitiveFields: [
        { field: "patient_name", type: "Name", sensitivity: "High", flow: ["Claims System (SaaS)", "API Extract", "Landing Zone", "Classification (NLP)", "Catalog -> Tagged PHI", "Curated View (tokenized)", "Analytics"] },
        { field: "diagnosis", type: "Text", sensitivity: "High", flow: ["Claims System", "Extract", "Landing Zone", "Classification", "Catalog", "Curated View"] }
      ]
    },
    {
      name: "Sales_Leads",
      label: "Internal",
      confidence: 92,
      status: "Approved",
      retention: "1 Year",
      sensitiveFields: [
        { field: "lead_source", type: "Text", sensitivity: "Low", flow: ["Marketing App", "Ingest", "Landing Zone", "Classification -> Internal", "Catalog", "Reports"] }
      ]
    }
  ];

  const auditReports = [
    { id: 1, name: "Quarterly Compliance Report (Q3)", date: "2025-09-30", status: "Complete" },
    { id: 2, name: "Access Audit - Sensitive Fields", date: "2025-10-21", status: "Complete" },
    { id: 3, name: "Ad-hoc Incident Review", date: "2025-11-05", status: "Pending" }
  ];

  const handleLogin = (role) => {
    setUserRole(role);
  };

  if (!userRole) {
    return (
      <div className="p-10 text-center space-y-6">
        <h1 className="text-2xl font-bold text-sky-400">Smart Data Classification & Governance Portal</h1>
        <p className="text-slate-400">Select your role to continue</p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => handleLogin("viewer")}>Viewer</Button>
          <Button onClick={() => handleLogin("steward")}>Data Steward</Button>
          <Button onClick={() => handleLogin("admin")}>Admin</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-sky-400 flex items-center gap-2">
            <Shield className="text-sky-400" /> Smart Data Classification & Governance
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            Monitor datasets, review AI classifications, retention policies, audit reports, and visualize end-to-end data flow for sensitive fields.
          </p>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-sm">Logged in as: <strong>{userRole}</strong></p>
          <Button size="sm" variant="outline" onClick={() => setUserRole("")}>Logout</Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex gap-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="datasets">Datasets</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="audits">Audit Reports</TabsTrigger>
          <TabsTrigger value="flows">Sensitive Field Flows</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Governance Coverage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-400">Overall classification coverage</p>
              <Progress value={82} />
              <div className="flex justify-between text-xs text-slate-500">
                <span>82% datasets classified</span>
                <span>Goal: 100%</span>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Compliant Datasets</CardTitle>
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-semibold text-green-400">124</h2>
                <p className="text-slate-400 text-sm">Fully governed assets</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Pending Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-semibold text-yellow-400">18</h2>
                <p className="text-slate-400 text-sm">Awaiting steward approval</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Policy Violations</CardTitle>
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-semibold text-red-400">5</h2>
                <p className="text-slate-400 text-sm">Detected via continuous scan</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Average Sensitivity Score */}
            <Card>
              <CardHeader>
                <CardTitle>Average Sensitivity Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <div className="text-7xl font-bold text-sky-400">0.73</div>
                    <p className="text-slate-400 text-sm mt-2">Across all datasets</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Datasets by Sensitivity Score */}
            <Card>
              <CardHeader>
                <CardTitle>Top Datasets by Sensitivity Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {datasets.map((dataset, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">{dataset.name}</span>
                        <span className="text-sky-400 font-semibold">{(dataset.confidence / 100).toFixed(2)}</span>
                      </div>
                      <div className="relative w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${dataset.confidence}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="datasets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dataset Classification & Retention Details</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Label</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Retention</TableHead>
                    <TableHead>Status</TableHead>
                    {userRole !== "viewer" && <TableHead>Action</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {datasets.map((d, i) => (
                    <TableRow key={i}>
                      <TableCell>{d.name}</TableCell>
                      <TableCell>{d.label}</TableCell>
                      <TableCell>{d.confidence}%</TableCell>
                      <TableCell className="flex items-center gap-1"><Clock className="w-4 h-4 text-sky-400" />{d.retention}</TableCell>
                      <TableCell>
                        {d.status === "Approved" ? (
                          <span className="text-green-400 flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" /> {d.status}
                          </span>
                        ) : (
                          <span className="text-yellow-400 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" /> {d.status}
                          </span>
                        )}
                      </TableCell>
                      {userRole !== "viewer" && (
                        <TableCell>
                          <Button size="sm" variant="outline" className="flex items-center gap-1">
                            <Eye className="w-4 h-4" /> Review
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-400 text-sm space-y-2">
              <p><AlertCircle className="inline w-4 h-4 text-red-400 mr-1" /> Policy Violation: Unmasked PII in dataset <strong>Customer_Accounts</strong></p>
              <p><AlertCircle className="inline w-4 h-4 text-yellow-400 mr-1" /> Steward Action Required: Low confidence label detected in <strong>Claims_Data</strong></p>
              <p><CheckCircle className="inline w-4 h-4 text-green-400 mr-1" /> Resolution: Masking applied and verified for <strong>Sales_Leads</strong></p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Audit Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditReports.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>{r.name}</TableCell>
                      <TableCell>{r.date}</TableCell>
                      <TableCell>{r.status}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="flex items-center gap-2"><Download className="w-4 h-4" /> CSV</Button>
                          {userRole === "admin" && (<Button size="sm" variant="outline" className="flex items-center gap-2"><FileText className="w-4 h-4" /> View</Button>)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flows" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sensitive Field End-to-End Flows</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {datasets.map((d, idx) => (
                  <div key={idx} className="p-4 border rounded-lg bg-slate-800">
                    <h3 className="font-semibold text-lg">{d.name} <span className="text-sm text-slate-400">({d.label})</span></h3>
                    <p className="text-sm text-slate-400">Classification Confidence: <strong>{d.confidence}%</strong> • Retention: <strong>{d.retention}</strong></p>

                    <div className="mt-3 space-y-2">
                      {d.sensitiveFields.map((f, i) => (
                        <div key={i} className="p-3 bg-slate-900 rounded">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="text-sm text-slate-300"><strong>{f.field}</strong> — {f.type} • Sensitivity: <span className={`px-2 py-0.5 rounded ${f.sensitivity === 'High' ? 'bg-red-600' : f.sensitivity === 'Medium' ? 'bg-yellow-600' : 'bg-green-600'}`}>{f.sensitivity}</span></div>
                              <div className="text-xs text-slate-500 mt-1">End-to-end flow:</div>
                              <div className="flex items-center gap-2 mt-2 text-xs text-slate-300">
                                {f.flow.map((step, sIdx) => (
                                  <span key={sIdx} className="inline-flex items-center gap-1">
                                    <span>{step}</span>
                                    {sIdx < f.flow.length - 1 && <ArrowRight className="w-3 h-3 text-slate-500" />}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <Button size="sm" variant="outline" className="ml-4">View Lineage</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
