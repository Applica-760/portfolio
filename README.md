# Portfolio

React + TypeScript で構築した個人ポートフォリオサイト。GitHub Pages にデプロイしています。

**サイト:** https://applica-760.github.io/portfolio/

---

## Tech Stack

| カテゴリ | 技術 |
|---|---|
| フレームワーク | React 19 + TypeScript |
| UIライブラリ | Mantine v8 |
| ルーティング | React Router v7 |
| コンテンツ描画 | react-markdown + rehype-raw |
| ビルド | Vite |
| デプロイ | GitHub Pages (GitHub Actions) |

---

## 設計の工夫

### コンテンツとロジックの完全分離

各実績のコンテンツは `src/contents/` 配下で管理しています。新しい実績を追加するには、`works.content.ts` に実績を登録し、`works/<id>/` に `content.ja.md` と `content.en.md` を作成します。

トップのLinksには `featuredLinks.ts` の掲載順で、各言語のMarkdownにあるリンクカードを表示します。指定したURLが見つからない場合、開発中はそのカードを省き、本番ビルドでは対象の言語とURLを報告して停止します。

### カスタム MarkdownRenderer によるリッチなコンテンツ記述

各実績ページのコンテンツは Markdown ファイルで記述し、`MarkdownRenderer` コンポーネントが描画します。標準の Markdown 記法で簡単かつ柔軟にコンテンツの作成が行えます。さらに独自カスタム要素によって、コンテンツファイルから直接リンクカードや画像レイアウトを組み込めます。

```markdown
<linkcard-container>
  <linkcard url="https://..." title="タイトル" description="説明" image="..."></linkcard>
</linkcard-container>

<image-row>
  <img src="url1" alt="画像1" />
  <img src="url2" alt="画像2" />
</image-row>
```

---

## ディレクトリ構成

```
src/
├── app/
│   ├── App.tsx              # MantineProvider / RouterProvider のルート
│   ├── LanguageLayout.tsx   # URLの言語を検証し、HTMLの言語に反映
│   └── routes.tsx           # /:lang ベースの言語対応ルーティング
├── components/
│   ├── common/              # Footer
│   ├── profile/             # Hero・Links・Education
│   ├── works/               # Works・Experience 共通のコンポーネント
│   └── ui/                  # 汎用UIコンポーネント
│       ├── MarkdownRenderer.tsx
│       ├── LinkCard.tsx
│       ├── LinkCardContainer.tsx
│       └── ImageRow.tsx
├── contents/
│   ├── types.ts             # LocalizedContent<T> など共通型
│   ├── hero.content.ts      # 名前・専門分野・SNS
│   ├── links.content.ts     # 言語ごとのリンクカードの集約
│   ├── featuredLinks.ts     # トップに掲載するリンクと表示順
│   ├── education.content.ts # 学歴（ja/en）
│   ├── works.content.ts     # Works・Experience の掲載情報（ja/en）
│   └── works/               # 各実績の詳細コンテンツ
│       ├── laplust/
│       │   ├── content.ja.md
│       │   └── content.en.md
│       └── ...
├── hooks/
│   └── useContent.ts        # URLの言語に対応するコンテンツを返すフック
└── pages/
    ├── Home/
    ├── Links/
    └── Works/
```
