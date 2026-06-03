module.exports = {
  apps: [
    {
      name: 'kimi-agent-dashboard',
      script: 'npm',
      args: 'run dev',
      cwd: './',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
      },
      env_production: {
        NODE_ENV: 'production',
      },
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      // 对于 Vite 开发服务器，不使用 watch 模式
      // Vite 自带热重载功能
      ignore_watch: [
        'node_modules',
        'logs',
        'dist',
        '.git'
      ],
    }
  ]
};
