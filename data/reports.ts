export interface EmployeeReport {
  id: string;
  employeeName: string;
  content: string;
  submittedAt: Date;
}

export const mockEmployeeReports: EmployeeReport[] = [
  {
    id: "report-1",
    employeeName: "张三",
    content: `本周工作总结：

1. 完成了用户登录页面的重构，使用了新的设计规范
2. 优化了移动端的响应式布局，修复了iPhone上的显示问题
3. 参与了前端技术分享会，分享了React Hooks的最佳实践
4. 开始学习TypeScript，为后续项目做准备

遇到的问题：
- API接口偶尔会出现超时，需要后端配合优化

下周计划：
- 继续完善用户注册流程
- 学习TypeScript高级特性`,
    submittedAt: new Date("2025-11-15"),
  },
  {
    id: "report-2",
    employeeName: "李四",
    content: `本周工作内容：

1. 完成了用户认证服务的重构，引入了JWT令牌机制
2. 优化了数据库查询性能，平均响应时间减少30%
3. 编写了API文档，使用Swagger进行接口管理
4. 参与代码审查，发现并修复了3个潜在的安全漏洞

技术难点：
- 在高并发场景下保证数据一致性

下周计划：
- 实现缓存机制进一步提升性能
- 设计新的微服务架构`,
    submittedAt: new Date("2025-11-15"),
  },
  {
    id: "report-3",
    employeeName: "王五",
    content: `本周工作进展：

1. 完成了新功能的用户流程图设计
2. 与前端团队密切配合，优化了用户界面的交互体验
3. 进行了用户访谈，收集了5个用户的反馈意见
4. 更新了产品需求文档，明确了功能优先级

设计思考：
- 需要在简洁性和功能性之间找到更好的平衡

下周计划：
- 设计移动端的新功能界面
- 准备产品发布会材料`,
    submittedAt: new Date("2025-11-15"),
  },
  {
    id: "report-4",
    employeeName: "赵六",
    content: `本周测试工作：

1. 完成了v2.1版本的全面回归测试
2. 编写了自动化测试脚本，覆盖率达到85%
3. 发现了12个bug，其中8个为高优先级
4. 参与了敏捷开发流程的改进建议

测试发现：
- 接口稳定性还需要进一步提升
- 移动端兼容性测试覆盖不全

下周计划：
- 完善自动化测试框架
- 开展性能测试`,
    submittedAt: new Date("2025-11-15"),
  },
  {
    id: "report-5",
    employeeName: "钱七",
    content: `本周运维工作：

1. 完成了服务器集群的扩容，新增了3台应用服务器
2. 优化了监控告警系统，减少了误报率
3. 实施了数据库备份策略的改进
4. 处理了2起线上故障，均在5分钟内恢复

系统状态：
- CPU使用率：平均45%
- 内存使用率：平均62%
- 响应时间：平均120ms

下周计划：
- 实施容器化部署方案
- 优化日志收集和分析系统`,
    submittedAt: new Date("2025-11-15"),
  }
];
