# 🚀 クイックスタートガイド

## 問題が発生した場合

### ❌ `ERR_CONNECTION_REFUSED` エラーが出た場合

**原因**: ローカル HTTP サーバが起動していない

**解決方法**:

#### 方法 1: スクリプトで自動起動（推奨）

```bash
cd /path/to/todo-app
./start-server.sh
```

ブラウザで http://localhost:8000 を開く

#### 方法 2: 手動でサーバを起動

```bash
cd /path/to/todo-app
npm run build        # TypeScript をコンパイル
python3 -m http.server 8000
```

#### 方法 3: 別のポートを使用する場合

```bash
./start-server.sh 3000    # ポート 3000 で起動
```

その後、http://localhost:3000 でアクセス

---

## 🛠️ セットアップ手順

### 1. 初回インストール

```bash
cd /path/to/todo-app
npm install
```

### 2. TypeScript をコンパイル

```bash
npm run build
```

### 3. サーバを起動

```bash
./start-server.sh
```

### 4. ブラウザで開く

http://localhost:8000

---

## 📱 ブラウザ以外の方法で直接 HTML を開く場合

`index.html` をファイルエクスプローラーからダブルクリックして開くことも可能ですが、`localStorage` や相対パスで問題が生じる可能性があります。**HTTP サーバ経由での起動を推奨します**。

---

## ✅ 動作確認

サーバ起動後、以下の URL でアクセスできます：

- **メインアプリ**: http://localhost:8000
- **テストランナー**: http://localhost:8000/tests/test-runner.html

---

## 🔧 よくある問題

| 問題                     | 原因                   | 解決策                                  |
| ------------------------ | ---------------------- | --------------------------------------- |
| `ERR_CONNECTION_REFUSED` | サーバが起動していない | `./start-server.sh` を実行              |
| ポート 8000 が使用中     | 別プロセスが占有       | `./start-server.sh 3000` で別ポート使用 |
| TypeScript エラー        | ソースコードに型エラー | `npm run type-check` で確認             |
| ファイルが見つからない   | ビルド前に起動         | `npm run build` を先に実行              |

---

## 💡 開発ヒント

### ウォッチモードで開発する

```bash
# ターミナル1: TypeScript を監視してコンパイル
npm run build:watch

# ターミナル2: サーバを起動
python3 -m http.server 8000
```

このコマンドで、ファイルを保存するたびに自動的に `app.js` がコンパイルされます。ブラウザをリロード（Cmd+R）すれば変更が反映されます。

---

## 📚 参考リンク

- [README.md](./README.md) - 詳細なドキュメント
- [TypeScript 公式](https://www.typescriptlang.org/)
- [Node.js HTTP Server](https://nodejs.org/)

---

**トラブルシューティング後も問題が続く場合は、コンソール (F12 キー) でエラーメッセージを確認してください。**
