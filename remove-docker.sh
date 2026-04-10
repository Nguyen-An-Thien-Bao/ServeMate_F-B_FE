#!/bin/bash

# Script xóa mọi thứ Docker trong project FE

echo "🧹 Bắt đầu xoá Docker..."

# 1️⃣ Xóa file Docker
echo "Xóa Dockerfile*, docker-compose.yml, .dockerignore nếu có..."
rm -f Dockerfile* docker-compose.yml .dockerignore

# 2️⃣ Xóa thư mục docker/
if [ -d "docker" ]; then
    echo "Xóa thư mục docker/..."
    rm -rf docker
fi

# 3️⃣ Xóa script docker:* trong package.json
if [ -f "package.json" ]; then
    echo "Xóa script docker:* trong package.json..."
    # backup trước
    cp package.json package.json.bak
    # dùng jq để xóa key docker:*
    if command -v jq >/dev/null 2>&1; then
        jq 'if .scripts then .scripts |= with_entries(select(.key|test("^docker:")|not)) else . end' package.json.bak > package.json
        echo "✅ Đã xóa script docker:* trong package.json"
    else
        echo "⚠️ Chưa cài jq, vui lòng xóa các script docker:* trong package.json thủ công"
    fi
fi

# 4️⃣ Thông báo về .env
if [ -f ".env" ]; then
    echo "⚠️ Kiểm tra file .env, xóa các biến môi trường liên quan Docker (DOCKER_*, CONTAINER_*, IMAGE_*) nếu có."
fi

echo "🧹 Hoàn tất! Docker đã được gỡ khỏi project FE."