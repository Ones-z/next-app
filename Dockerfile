# 第一阶段：构建
FROM node:22-alpine AS builder

WORKDIR /app

# 复制依赖配置
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production && npm cache clean --force

# 复制源码
COPY . .

Run npm run dev

## 构建项目（根据你的项目调整命令）
#RUN npm run build
#
## 第二阶段：运行
#FROM nginx:alpine
#
## 复制构建产物到 nginx 默认目录
#COPY --from=builder /app/dist /usr/share/nginx/html
#
## 可选：复制自定义 nginx 配置（用于 SPA 路由等）
## COPY nginx.conf /etc/nginx/nginx.conf
#
#EXPOSE 80
#
#CMD ["nginx", "-g", "daemon off;"]
