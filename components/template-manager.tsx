"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, FileText } from "lucide-react";
import { Template, mockTemplates } from "@/data";

interface TemplateManagerProps {
  selectedTemplate: Template | null;
  onSelectTemplate: (template: Template | null) => void;
}

export function TemplateManager({ selectedTemplate, onSelectTemplate }: TemplateManagerProps) {
  const [templates, setTemplates] = useState<Template[]>(mockTemplates);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateContent, setNewTemplateContent] = useState("");

  const handleCreateTemplate = () => {
    if (!newTemplateName.trim() || !newTemplateContent.trim()) return;

    const newTemplate: Template = {
      id: `template-${Date.now()}`,
      name: newTemplateName.trim(),
      content: newTemplateContent.trim(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTemplates([...templates, newTemplate]);
    setNewTemplateName("");
    setNewTemplateContent("");
    setIsCreateDialogOpen(false);
  };

  const handleEditTemplate = () => {
    if (!editingTemplate || !newTemplateName.trim() || !newTemplateContent.trim()) return;

    const updatedTemplates = templates.map(template =>
      template.id === editingTemplate.id
        ? {
            ...template,
            name: newTemplateName.trim(),
            content: newTemplateContent.trim(),
            updatedAt: new Date(),
          }
        : template
    );

    setTemplates(updatedTemplates);
    setNewTemplateName("");
    setNewTemplateContent("");
    setIsEditDialogOpen(false);
    setEditingTemplate(null);
  };

  const handleDeleteTemplate = (templateId: string) => {
    setTemplates(templates.filter(template => template.id !== templateId));
    if (selectedTemplate?.id === templateId) {
      onSelectTemplate(null);
    }
  };

  const openEditDialog = (template: Template) => {
    setEditingTemplate(template);
    setNewTemplateName(template.name);
    setNewTemplateContent(template.content);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black">周报汇总模板</h2>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              新建模板
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>创建新模板</DialogTitle>
              <DialogDescription>
                创建一个新的周报汇总模板，用于生成结构化的汇总报告。
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold">模板名称</label>
                <input
                  type="text"
                  className="w-full mt-1 px-3 py-2 neobrut-border-sm neobrut-shadow-sm rounded-none font-medium focus-visible:outline-none focus-visible:neobrut-border focus-visible:neobrut-shadow"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="请输入模板名称"
                />
              </div>
              <div>
                <label className="text-sm font-bold">模板内容</label>
                <Textarea
                  className="mt-1 min-h-[300px]"
                  value={newTemplateContent}
                  onChange={(e) => setNewTemplateContent(e.target.value)}
                  placeholder="请输入模板内容，支持Markdown格式"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  取消
                </Button>
                <Button onClick={handleCreateTemplate}>
                  创建
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all ${
              selectedTemplate?.id === template.id
                ? "neobrut-border neobrut-shadow bg-accent"
                : "hover:neobrut-shadow-lg"
            }`}
            onClick={() => onSelectTemplate(template)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  {template.name}
                </CardTitle>
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditDialog(template);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteTemplate(template.id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardDescription>
                更新时间: {template.updatedAt.toLocaleDateString('zh-CN')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 line-clamp-3">
                {template.content.substring(0, 100)}...
              </div>
              {selectedTemplate?.id === template.id && (
                <Badge variant="secondary" className="mt-2">
                  已选中
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 编辑模板对话框 */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>编辑模板</DialogTitle>
            <DialogDescription>
              修改模板名称和内容。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">模板名称</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                placeholder="请输入模板名称"
              />
            </div>
            <div>
              <label className="text-sm font-medium">模板内容</label>
              <Textarea
                className="mt-1 min-h-[300px]"
                value={newTemplateContent}
                onChange={(e) => setNewTemplateContent(e.target.value)}
                placeholder="请输入模板内容，支持Markdown格式"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                取消
              </Button>
              <Button onClick={handleEditTemplate}>
                保存
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
