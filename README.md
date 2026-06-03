# Hair Doctor ALMA — Website

滋賀県大津市・唐崎の美容室「Hair Doctor ALMA（ヘアドクターアルマ）」のWebサイト。
マゼンタ×パープルのネオン調・スマートフォン特化のデザイン。静的HTML/CSS/JSのみで動作します。

## ページ構成
| ファイル | 内容 |
|---|---|
| `index.html` | TOP（メインビジュアル / コンセプト / スタイル / メニュー / スタッフ / 店舗 / 口コミ / 採用 / SNS） |
| `style.html` | STYLE（スタイル集） |
| `menu.html` | MENU（料金表） |
| `staff.html` | STAFF（スタッフ紹介） |
| `salon.html` | SALON / ACCESS（店舗情報・地図） |
| `recruit.html` | RECRUIT（採用情報） |
| `assets/style.css` | 共通デザインCSS |
| `assets/chrome.js` | 共通ヘッダー・ナビ・フッター・予約バー |
| `assets/site.js` | スライダー・スクロール演出・ナビ開閉 |

## 公開方法（GitHub Pages）
1. このリポジトリを GitHub に push
2. リポジトリの **Settings → Pages** を開く
3. **Source** を `Deploy from a branch`、Branch を `main` / `/ (root)` に設定して保存
4. 数十秒後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

ビルド不要。`index.html` をブラウザで直接開いても表示できます。

## 差し替え・編集メモ
- **写真**: 現在は HOT PEPPER Beauty 掲載画像を参照しています。自前の写真に差し替える場合は各HTMLの `<img class="ph" src="...">` を変更してください。
- **電話番号**: 仮の番号 `077-511-0000` を使用中。`assets/chrome.js`・`salon.html`・`recruit.html`・`index.html` の `tel:` と表示を実際の番号に変更してください。
- **Instagram**: `https://www.instagram.com/` を実アカウントURLに変更してください（`assets/chrome.js` ほか）。
- **WEB予約**: HOT PEPPER Beauty の予約ページにリンク済み。

## 情報の出典
店舗情報・メニュー・口コミは HOT PEPPER Beauty 掲載情報を基にしています。

© Hair Doctor ALMA
