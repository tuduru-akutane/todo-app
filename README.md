# Todo App - TypeScript 版

シンプルで使いやすい Todo アプリケーションを TypeScript で実装しました。

## 📂 プロジェクト構成

```
todo-app/
├── app.ts              # TypeScript ソースコード（メインの実装）
├── app.js              # コンパイル後の JavaScript（ブラウザで実行）
├── app.d.ts            # TypeScript 型定義ファイル
├── app.js.map          # JavaScript デバッグマップ
├── app.d.ts.map        # 型定義デバッグマップ
├── index.html          # HTML（ブラウザUI）
├── style.css           # スタイル
├── package.json        # npm 設定
├── tsconfig.json       # TypeScript コンパイラ設定
├── tests/              # テストディレクトリ
│   ├── test-runner.html
│   └── test-suite.js
└── README.md           # このファイル
```

## 🚀 セットアップ

### 前提条件

- Node.js (v14 以上推奨)
- npm (Node.js に含まれる)

### インストール

```bash
npm install
```

## 🔨 ビルドコマンド

### 開発用（単一ビルド）

```bash
npm run build
```

### ウォッチモード（ファイル変更時に自動コンパイル）

```bash
npm run build:watch
```

### 型チェックのみ（コンパイルなし）

```bash
npm run type-check
```

## 🌐 ブラウザで実行

1. ビルドしてから、`index.html` をブラウザで開く

   ```bash
   npm run build
   open index.html
   ```

2. または、簡易 HTTP サーバで起動
   ```bash
   python3 -m http.server 8000
   # http://localhost:8000 でアクセス
   ```

## ✅ テスト

テストランナーをブラウザで開く：

```bash
open tests/test-runner.html
```

または HTTP サーバ経由：

```bash
python3 -m http.server 8000
# http://localhost:8000/tests/test-runner.html でアクセス
```

### テスト一覧

- ✅ `testAddTodo` - Todo 追加機能
- ✅ `testToggleComplete` - 完了状態の切り替え
- ✅ `testDeleteTodoWithUndo` - Undo 付き削除
- ✅ `testSortTodos` - ソート機能
- ✅ `testMoveCompletedToBottom` - 完了タスクを下に移動
- ✅ `testHideCompleted` - 完了タスクを非表示
- ✅ `testSettings` - 設定の保存・読み込み

## 📝 主な機能

- ✨ **Todo 管理**: 追加、削除、完了状態の管理
- 🔄 **Undo 機能**: 削除したタスクを復元可能
- 🎨 **テーマ**: ライト / ダークテーマの切り替え
- 📌 **フィルタリング**: 完了済みタスクを非表示
- ⬇️ **ソート**: 完了済みタスクを下に移動、名前でソート
- 💾 **永続化**: localStorage を使用して自動保存

## 🏗️ 技術スタック

- **言語**: TypeScript 5.3+
- **ランタイム**: Vanilla JavaScript (ブラウザ)
- **ストレージ**: localStorage
- **テスト**: カスタムテストフレームワーク（tests/）

## 📚 TypeScript の利点

このプロジェクトで TypeScript を使用することで、以下のメリットが得られます：

1. **静的型チェック**: IDE の補完が強化され、バグを早期に発見できる
2. **自己文書化**: 関数の引数と戻り値の型が明確
3. **保守性向上**: リファクタリング時の影響範囲が把握しやすい
4. **将来の拡張**: React や Node.js 導入への移行がスムーズ

## 🔄 開発フロー

1. **TypeScript で編集**: `app.ts` を修正
2. **コンパイル**: `npm run build` を実行
3. **テスト**: `index.html` や `tests/test-runner.html` でブラウザテスト
4. **デバッグ**: ソースマップ (`app.js.map`) で TypeScript コードをステップ実行可能

### ウォッチモードを使用する場合

```bash
npm run build:watch
```

このコマンドを実行すると、`app.ts` の変更を自動検出してコンパイルします。

## 📖 コード例

### Todo の追加

```typescript
addTodo("買い物に行く");
```

### Todo の完了状態を切り替え

```typescript
toggleCompleted(1); // ID が 1 の Todo の状態を反転
```

### 削除（Undo 付き）

```typescript
deleteTodoWithUndo(2); // ID が 2 の Todo を削除、Undo 可能
```

## 🛠️ トラブルシューティング

### Q: npm install でエラーが出た

A: Node.js のバージョンを確認してください。v14 以上が必要です。

```bash
node --version
npm --version
```

### Q: コンパイルが成功しない

A: 型エラーがないか確認します。

```bash
npm run type-check
```

### Q: テストが実行されない

A: ブラウザのコンソールを確認してください（F12 キー）。関数のグローバルスコープへのエクスポート確認。

## 📄 ライセンス

MIT

## 👤 作成者

[プロジェクト情報]

---

**最終更新**: 2025 年 11 月 13 日
