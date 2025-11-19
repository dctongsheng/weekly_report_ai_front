export interface Template {
  id: string;
  name: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export const mockTemplates: Template[] = [
  {
    id: "template-1",
    name: "标准周报模板",
    content: `# 本周工作总结

## 团队整体进展
[请总结团队本周的整体工作进展]

## 主要成果
[请列出本周团队取得的主要成果]

## 存在问题
[请说明工作中遇到的问题和挑战]

## 下周计划
[请说明下周的工作计划和重点]

## 其他事项
[请说明其他需要汇报的事项]`,
    createdAt: new Date("2025-11-01"),
    updatedAt: new Date("2025-11-01"),
  },
  {
    id: "template-2",
    name: "项目进展模板",
    content: `# 项目进展周报

## 项目状态概览
[请概述项目当前的状态]

## 本周完成工作
[请详细列出本周完成的具体工作]

## 进度对比
- 计划进度: [请填写]
- 实际进度: [请填写]
- 进度偏差: [请填写]

## 风险识别
[请识别当前存在的风险点]

## 资源需求
[请说明需要的资源支持]

## 下周重点工作
[请明确下周的重点工作内容]`,
    createdAt: new Date("2025-11-05"),
    updatedAt: new Date("2025-11-05"),
  },
  {
    id: "template-3",
    name: "技术团队模板",
    content: `# 技术团队周报

## 开发进展
[请总结开发工作的进展情况]

## 技术难点及解决方案
[请描述遇到的技术难题及解决方法]

## 代码质量
- 代码覆盖率: [请填写]
- 技术债务: [请填写]
- 代码审查情况: [请填写]

## 技术分享
[请分享本周的技术学习和交流内容]

## 工具优化
[请说明对开发工具或流程的优化]

## 技术预研
[请描述正在进行的技术预研工作]`,
    createdAt: new Date("2025-11-10"),
    updatedAt: new Date("2025-11-10"),
  }
];
