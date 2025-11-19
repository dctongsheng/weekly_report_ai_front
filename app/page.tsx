"use client";

import { useState } from "react";
import { TemplateManager } from "@/components/template-manager";
import { ReportInput } from "@/components/report-input";
import { AISummary } from "@/components/ai-summary";
import { Template, EmployeeReport } from "@/data";

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [reports, setReports] = useState<EmployeeReport[]>([]);

  const handleAddReport = (report: EmployeeReport) => {
    setReports([...reports, report]);
  };

  const handleRemoveReport = (reportId: string) => {
    setReports(reports.filter(report => report.id !== reportId));
  };

  const handleGenerateSummary = () => {
    // 重置汇总状态的逻辑可以在这里处理
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4" style={{ color: 'var(--foreground)' }}>
            周报汇总AI助手
          </h1>
          <p className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            智能汇总团队成员周报，生成结构化报告
          </p>
        </div>

        {/* 主要内容区域 */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* 左侧：模板管理和周报输入 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 模板管理 */}
            <div className="neobrut-border neobrut-shadow bg-white p-6" style={{ background: 'var(--card)' }}>
              <TemplateManager
                selectedTemplate={selectedTemplate}
                onSelectTemplate={setSelectedTemplate}
              />
            </div>

            {/* 周报输入 */}
            <div className="neobrut-border neobrut-shadow bg-white p-6" style={{ background: 'var(--card)' }}>
              <ReportInput
                reports={reports}
                onAddReport={handleAddReport}
                onRemoveReport={handleRemoveReport}
              />
            </div>
          </div>

          {/* 右侧：AI汇总 */}
          <div className="lg:col-span-1">
            <div className="neobrut-border neobrut-shadow bg-white p-6 sticky top-8" style={{ background: 'var(--card)' }}>
              <AISummary
                selectedTemplate={selectedTemplate}
                reports={reports}
                onGenerateSummary={handleGenerateSummary}
              />
            </div>
          </div>
        </div>

        {/* 页脚 */}
        <footer className="mt-12 text-center font-bold text-sm neobrut-border-sm inline-block px-6 py-3 mx-auto" style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
          <p>© 2025 周报汇总AI助手 - 本地处理，保护隐私</p>
        </footer>
      </div>
    </div>
  );
}
