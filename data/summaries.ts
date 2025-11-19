export interface SummarySection {
  title: string;
  content: string;
  references: string[]; // 引用的员工周报ID列表
}

export interface AISummary {
  id: string;
  templateId: string;
  templateName: string;
  sections: SummarySection[];
  generatedAt: Date;
  reportIds: string[]; // 参与汇总的周报ID列表
}

export const mockAISummaries: AISummary[] = [
  {
    id: "summary-1",
    templateId: "template-1",
    templateName: "标准周报模板",
    sections: [
      {
        title: "团队整体进展",
        content: "本周团队在前端重构、后端优化、产品设计、测试完善以及运维保障等方面都取得了显著进展。整体工作进展顺利，各项任务按计划完成。",
        references: ["report-1", "report-2", "report-3", "report-4", "report-5"]
      },
      {
        title: "主要成果",
        content: "1. 前端团队完成了用户登录页面重构和移动端响应式布局优化\n2. 后端团队重构了用户认证服务，性能提升30%\n3. 产品团队完成了新功能流程图设计并收集用户反馈\n4. 测试团队完善了自动化测试脚本，覆盖率达85%\n5. 运维团队完成了服务器扩容和监控系统优化",
        references: ["report-1", "report-2", "report-3", "report-4", "report-5"]
      },
      {
        title: "存在问题",
        content: "1. API接口偶尔出现超时问题（后端团队反馈）\n2. 高并发场景下数据一致性保障存在技术难点\n3. 移动端兼容性测试覆盖不全\n4. 需要在简洁性和功能性之间找到更好平衡",
        references: ["report-1", "report-2", "report-4", "report-3"]
      },
      {
        title: "下周计划",
        content: "1. 前端团队将继续完善用户注册流程并学习TypeScript\n2. 后端团队将实现缓存机制和微服务架构设计\n3. 产品团队将设计移动端新功能界面\n4. 测试团队将完善自动化框架并开展性能测试\n5. 运维团队将实施容器化部署和日志优化",
        references: ["report-1", "report-2", "report-3", "report-4", "report-5"]
      }
    ],
    generatedAt: new Date("2025-11-16"),
    reportIds: ["report-1", "report-2", "report-3", "report-4", "report-5"]
  }
];
