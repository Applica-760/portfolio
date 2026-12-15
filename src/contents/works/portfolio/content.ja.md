# 概要

このポートフォリオサイト自体を開発しました。<br>
React + TypeScript で構築し、GitHub Pages にデプロイしています。<br>
カスタム Markdown レンダラー・コンポーネント設計など、実装上のこだわりが詰まっています。

<br>

# 設計の工夫

## コンテンツとロジックの完全分離

各実績のコンテンツは `.md` / `.ts` ファイルとして `src/contents/` 配下に集約しており、UIコンポーネントには一切ハードコードしていません。<br>
新しい実績は `works.content.ts` に登録し、日英のMarkdownファイルを追加すれば、既存のUIコンポーネントを変更せずに掲載できます。

## カスタム MarkdownRenderer によるリッチなコンテンツ記述

各実績ページのコンテンツは Markdown ファイルで記述し、`MarkdownRenderer` が描画します。<br>
標準の Markdown 記法で簡単かつ柔軟にコンテンツの作成が行えます。
さらに独自カスタム要素によって、コンテンツファイルから直接リンクカードや画像レイアウトを組み込めます。



<br>

# ディレクトリ構成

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
├── contents/
│   ├── types.ts             # LocalizedContent<T> など共通型
│   ├── hero.content.ts      # 名前・専門分野・SNS
│   ├── links.content.ts     # 言語ごとのリンクカードの集約
│   ├── featuredLinks.ts     # トップに掲載するリンクと表示順
│   ├── education.content.ts # 学歴（ja/en）
│   ├── works.content.ts     # Works・Experience の掲載情報（ja/en）
│   └── works/               # 各実績の詳細コンテンツ
├── hooks/
│   └── useContent.ts        # URLの言語に対応するコンテンツを返すフック
└── pages/
```

<br>

# リンク

<linkcard-container>

<linkcard url="https://github.com/Applica-760/portfolio"
title="Portfolio GitHubリポジトリ"
description=""
image="https://assets.st-note.com/production/uploads/images/24127642/rectangle_large_type_2_802007386bb75d9db15a6dd2880e2584.jpg"></linkcard>

</linkcard-container>
