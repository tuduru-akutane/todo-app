#!/bin/bash

# Todo App ローカルサーバ起動スクリプト
# 自動でコンパイル → サーバ起動

echo "🚀 Todo App サーバを起動します..."
echo ""

# プロジェクトディレクトリに移動
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# TypeScript をコンパイル
echo "📦 TypeScript をコンパイル中..."
npm run build > /dev/null 2>&1

if [ $? -ne 0 ]; then
  echo "❌ コンパイルに失敗しました"
  exit 1
fi

echo "✅ コンパイル完了"
echo ""

# ポートを確認
PORT=${1:-8000}

# ポートが使用されているか確認
if lsof -i :$PORT > /dev/null 2>&1; then
  echo "⚠️  ポート $PORT は既に使用されています"
  echo "別のポートを指定できます: ./start-server.sh 3000"
  exit 1
fi

echo "🌐 http://localhost:$PORT でサーバを起動中..."
echo "Ctrl+C で停止"
echo ""

python3 -m http.server $PORT --bind 127.0.0.1
