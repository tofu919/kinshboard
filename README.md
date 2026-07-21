# 業務アプリポータル

社内業務システム（kintone、Garoon、Microsoft 365 など）へのリンクをカテゴリ・セクションごとに整理して表示するダッシュボードです。

## 技術スタック

- Next.js（App Router）
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react
- localStorage（データ保存）

## 起動方法

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

- 表示用ダッシュボード: `/`
- 管理・設定画面: `/admin`

## ビルド

```bash
npm run build
npm start
```

## Vercel へのデプロイ

1. [Vercel](https://vercel.com) にアカウントを作成し、GitHub リポジトリと連携します
2. リポジトリをインポートし、フレームワークは **Next.js** を選択します
3. ビルドコマンド: `npm run build`、出力ディレクトリ: `.next`（デフォルト）
4. 環境変数は現時点では不要です
5. 「Deploy」をクリックしてデプロイします

または Vercel CLI を使用する場合:

```bash
npm i -g vercel
vercel
```

## 主な機能

### 表示用ダッシュボード（`/`）

- セクション・カテゴリ別のリンク表示
- リアルタイム検索・絞り込み
- お気に入り登録
- 最近使用したリンク（最大6件）
- お知らせ表示
- レスポンシブ対応

### 管理画面（`/admin`）

- 基本設定（ポータル名、サブタイトルなど）
- リンク管理（CRUD、公開/非公開）
- セクション管理
- カテゴリ管理
- お知らせ管理
- データ管理（JSON エクスポート/インポート、初期化）

## データの保存場所

| データ | 保存先 | キー |
|--------|--------|------|
| ポータル設定・リンク・セクション等 | localStorage | `portal-data-v1` |
| お気に入り・最近使用 | localStorage | `portal-user-preferences-v1` |

データアクセスは `lib/storage/` のリポジトリ層に集約されており、UI コンポーネントから直接 localStorage にアクセスしません。

## ディレクトリ構成

```
app/                  # Next.js App Router ページ
components/
  dashboard/          # 表示用コンポーネント
  admin/              # 管理画面コンポーネント
  common/             # 共通コンポーネント
  ui/                 # shadcn/ui コンポーネント
data/                 # 初期データ
hooks/                # カスタムフック
lib/
  constants/          # 定数（サービス種別など）
  storage/            # データアクセス層
  utils/              # ユーティリティ
types/                # TypeScript 型定義
```

## 将来の拡張ポイント

### データベース移行

`lib/storage/types.ts` の `PortalRepository` インターフェースを実装した新しいリポジトリ（例: `VercelPostgresPortalRepository`）を作成し、`lib/storage/index.ts` で差し替えます。UI 層の変更は不要です。

### 認証追加

- `middleware.ts` で `/admin` ルートを保護
- 認証プロバイダー（NextAuth.js、Clerk など）を `app/layout.tsx` に追加
- 管理画面コンポーネントはそのまま利用可能

## ライセンス

Private
