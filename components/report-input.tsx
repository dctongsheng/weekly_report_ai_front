"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, X, FileText, User } from "lucide-react";
import { EmployeeReport } from "@/data";

interface ReportInputProps {
  reports: EmployeeReport[];
  onAddReport: (report: EmployeeReport) => void;
  onRemoveReport: (reportId: string) => void;
}

export function ReportInput({ reports, onAddReport, onRemoveReport }: ReportInputProps) {
  const [newReportName, setNewReportName] = useState("");
  const [newReportContent, setNewReportContent] = useState("");

  const handleAddReport = () => {
    if (!newReportName.trim() || !newReportContent.trim()) return;

    const newReport: EmployeeReport = {
      id: `report-${Date.now()}`,
      employeeName: newReportName.trim(),
      content: newReportContent.trim(),
      submittedAt: new Date(),
    };

    onAddReport(newReport);
    setNewReportName("");
    setNewReportContent("");
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 简单的文件读取模拟
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const fileName = file.name.split('.')[0]; // 去掉扩展名作为员工姓名

      const newReport: EmployeeReport = {
        id: `report-${Date.now()}`,
        employeeName: fileName,
        content: content,
        submittedAt: new Date(),
      };

      onAddReport(newReport);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-black">员工周报输入</h2>

      <Tabs defaultValue="manual" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="manual">手动输入</TabsTrigger>
          <TabsTrigger value="upload">文件上传</TabsTrigger>
        </TabsList>

        <TabsContent value="manual" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">添加员工周报</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-bold">员工姓名</label>
                <input
                  type="text"
                  className="w-full mt-1 px-3 py-2 neobrut-border-sm neobrut-shadow-sm rounded-none font-medium focus-visible:outline-none focus-visible:neobrut-border focus-visible:neobrut-shadow"
                  value={newReportName}
                  onChange={(e) => setNewReportName(e.target.value)}
                  placeholder="请输入员工姓名"
                />
              </div>
              <div>
                <label className="text-sm font-bold">周报内容</label>
                <Textarea
                  className="mt-1 min-h-[200px]"
                  value={newReportContent}
                  onChange={(e) => setNewReportContent(e.target.value)}
                  placeholder="请输入或粘贴员工周报内容"
                />
              </div>
              <Button onClick={handleAddReport} className="w-full">
                添加周报
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">文件上传</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="neobrut-border-sm neobrut-shadow-sm rounded-none p-6 text-center bg-accent/30">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <span className="text-sm font-bold text-primary hover:text-primary/80">
                      点击上传文件
                    </span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      accept=".txt,.md,.doc,.docx"
                      onChange={handleFileUpload}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-1">
                    支持 .txt, .md, .doc, .docx 格式文件
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 已添加的周报列表 */}
      {reports.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-md font-black">已添加的周报 ({reports.length})</h3>
          <div className="space-y-2">
            {reports.map((report) => (
              <Card key={report.id} className="relative hover:neobrut-shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <CardTitle className="text-base">{report.employeeName}</CardTitle>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveReport(report.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-600 line-clamp-3">
                    {report.content.substring(0, 200)}...
                  </div>
                  <div className="text-xs text-gray-400 mt-2">
                    提交时间: {report.submittedAt.toLocaleString('zh-CN')}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
