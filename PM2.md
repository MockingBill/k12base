# PM2 使用说明

PM2 已配置完成，以下是使用方法：

## 快速开始

### 1. 启动项目
```bash
npm run pm2:start
```

### 2. 查看状态
```bash
npm run pm2:status
```

### 3. 查看日志
```bash
npm run pm2:logs
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run pm2:start` | 启动应用 |
| `npm run pm2:stop` | 停止应用 |
| `npm run pm2:restart` | 重启应用 |
| `npm run pm2:delete` | 删除应用进程 |
| `npm run pm2:logs` | 查看实时日志 |
| `npm run pm2:status` | 查看进程状态 |

## 直接使用 PM2 命令

如果需要更多控制，也可以直接使用 pm2 命令：

```bash
# 启动
pm2 start ecosystem.config.cjs

# 查看所有进程
pm2 list

# 查看详细信息
pm2 show kimi-agent-dashboard

# 查看日志
pm2 logs kimi-agent-dashboard

# 清空日志
pm2 flush

# 监控
pm2 monit

# 重启
pm2 restart kimi-agent-dashboard

# 停止
pm2 stop kimi-agent-dashboard

# 删除
pm2 delete kimi-agent-dashboard
```

## 配置文件

PM2 配置文件位于：`ecosystem.config.cjs`

主要配置项：
- **name**: `kimi-agent-dashboard` - 应用名称
- **script**: 使用 npm run dev 启动
- **instances**: 1 - 单实例运行
- **autorestart**: true - 自动重启
- **max_memory_restart**: 1G - 内存超过 1GB 时重启

## 日志文件

日志文件保存在 `logs/` 目录：
- `pm2-out.log` - 标准输出日志
- `pm2-error.log` - 错误日志

## 开机自启（可选）

如果需要开机自动启动：

```bash
# 保存当前进程列表
pm2 save

# 生成开机启动脚本
pm2 startup

# 按照提示执行命令
```

## 注意事项

1. Vite 开发服务器自带热重载功能，PM2 的 watch 模式已禁用
2. 使用 PM2 后，可以在后台运行项目，即使关闭终端也不会停止
3. PM2 会自动管理进程，崩溃时会自动重启
