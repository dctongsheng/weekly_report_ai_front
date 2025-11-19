"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Download, Copy, CheckCircle } from "lucide-react";
import { Template } from "@/data";
import { EmployeeReport } from "@/data";

interface AISummaryProps {
  selectedTemplate: Template | null;
  reports: EmployeeReport[];
  onGenerateSummary: () => void;
}

interface SummaryResult {
  sections: Array<{
    title: string;
    content: string;
    references: string[];
  }>;
  generatedAt: Date;
}

export function AISummary({ selectedTemplate, reports, onGenerateSummary }: AISummaryProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState<SummaryResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerateSummary = async () => {
    if (!selectedTemplate || reports.length === 0) return;

    setIsGenerating(true);

    // 模拟AI处理时间
    await new Promise(resolve => setTimeout(resolve, 3000));

    // 模拟AI生成的结果（实际应该调用AI API）
    const mockSummary: SummaryResult = {
      sections: [
        {
          title: "团队整体进展",
          content: `本周团队在各个方面都取得了显著进展。整体工作进展顺利，各项任务按计划完成。`,
          references: reports.map(r => r.id)
        },
        {
          title: "主要成果",
          content: reports.map((report, index) =>
            `${index + 1}. ${report.employeeName}：${report.content.split('\n')[0]}`
          ).join('\n'),
          references: reports.map(r => r.id)
        },
        {
          title: "存在问题",
          content: "通过分析各员工周报，发现了一些共性问题需要关注和解决。",
          references: reports.slice(0, 2).map(r => r.id)
        },
        {
          title: "下周计划",
          content: "各团队成员都制定了明确的下周工作计划，重点关注技术优化和项目进度。",
          references: reports.map(r => r.id)
        }
      ],
      generatedAt: new Date()
    };

    setSummary(mockSummary);
    setIsGenerating(false);
  };

  const handleCopySummary = async () => {
    if (!summary) return;

    const summaryText = summary.sections
      .map(section => `# ${section.title}\n\n${section.content}`)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownloadSummary = () => {
    if (!summary) return;

    const summaryText = summary.sections
      .map(section => `# ${section.title}\n\n${section.content}`)
      .join('\n\n');

    const blob = new Blob([summaryText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `周报汇总_${summary.generatedAt.toLocaleDateString('zh-CN')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const canGenerate = selectedTemplate && reports.length > 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-black">AI智能汇总</h2>

      {!canGenerate && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-gray-500">
              <p>请先选择汇总模板并添加员工周报</p>
            </div>
          </CardContent>
        </Card>
      )}

      {canGenerate && !summary && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">汇总配置</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 neobrut-border-sm neobrut-shadow-sm bg-accent/30 rounded-none">
              <div>
                <p className="font-bold">选中模板</p>
                <p className="text-sm text-gray-600">{selectedTemplate.name}</p>
              </div>
              <Badge variant="secondary">{reports.length}份周报</Badge>
            </div>

            <Button
              onClick={handleGenerateSummary}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  正在生成汇总...
                </>
              ) : (
                '开始汇总'
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {summary && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-md font-black">汇总结果</h3>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleCopySummary}>
                {copied ? (
                  <CheckCircle className="mr-2 h-4 w-4" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                {copied ? '已复制' : '复制'}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadSummary}>
                <Download className="mr-2 h-4 w-4" />
                下载
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">基于"{selectedTemplate?.name}"的汇总报告</CardTitle>
                <Badge variant="outline">
                  生成时间: {summary.generatedAt.toLocaleString('zh-CN')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {summary.sections.map((section, index) => (
                <div key={index} className="neobrut-border-b-sm pb-4 last:border-b-0">
                  <h4 className="text-lg font-black mb-3">{section.title}</h4>
                  <div className="text-gray-700 whitespace-pre-line mb-3">
                    {section.content}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-xs text-gray-500 mr-2">引用来源:</span>
                    {section.references.map((refId) => {
                      const report = reports.find(r => r.id === refId);
                      return report ? (
                        <Badge key={refId} variant="outline" className="text-xs">
                          {report.employeeName}
                        </Badge>
                      ) : null;
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setSummary(null);
                onGenerateSummary();
              }}
            >
              重新生成
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
