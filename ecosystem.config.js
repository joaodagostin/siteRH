module.exports = {
  apps: [
    {
      name: "rh-moderno",
      script: "npm",
      args: "run preview -- --host 0.0.0.0 --port 9000",
      cwd: "/caminho/do/seu/projeto",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
}; 
