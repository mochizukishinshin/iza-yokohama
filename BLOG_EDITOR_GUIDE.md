# 健康ブログ：ChatGPT ＋ GitHub 承認管理・予約投稿
## 無料・外部AI APIなし
- 原稿作成：ChatGPTの定期実行（毎週月曜08:00 JST（7記事の草稿作成））。ChatGPT自身の機能で文章を作る。
- 管理：GitHub標準のPull Requests（PR）画面。原稿は `health-blog-draft/` ブランチに保存する。
- 承認：原稿を確認後、PRの **Merge pull request** を押す。
- 自動承認登録：`.github/workflows/approve-health-blog.yml` が、新規追加記事だけを `approved` 状態に変更し、マージした人を承認者として記録する。
- 予約公開：`.github/workflows/health-blog.yml` が毎日08:00 JSTに、予約日時到来済みの記事を公開する。
- この記事本文はAIが作成しても、**PRマージまでは公開しない**。参考資料・医療表現の確認は人間が行う。

## 管理ページ
https://marumarukamekame.github.io/iza-yokohama/admin/

## 原稿の準備
記事ファイルを `content/blog/posts/<slug>.json` として新しいPRブランチに保存する。JSONには `slug, status:"draft", title, description, category, image, imageFilename, imageAlt, imageStatus:"ready", introduction, sections(theme/background/dailyPoints/actions/cautions/summary), sources:[{title,url,checkedAt}], scheduledAt:"YYYY-MM-DDTHH:mm:ss+09:00"` を含める。画像は実在するリポジトリの画像を流用可能だが、記事テーマと合致するものを用いる。公開候補は次週の月曜から日曜、各日08:00 JSTとする。

**重要**：ChatGPTの定期タスクにGitHub連携が利用できない場合、原稿をPRに自動保存できない。タスクの実行履歴を確認すること。タスクを作成しただけではGitHub書込みの成功は保証されない。

## 投稿の安全対策
公開確認なしにAIの文章を発信しない。出典URLへのアクセスが可能でも、主張と原典の内容の整合は編集担当者が確認する。画像欠落・不備・未承認記事は公開しない。GitHubリポジトリは公開のためPRの草稿も閲覧可能な場合がある。

## 連絡先
本サイトの公開方式は既存GitHub Pages設定に依存する。初回マージ後、Actionsの「Approve merged health blog article」、その後に「Scheduled health blog publishing」を確認する。
