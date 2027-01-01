## GitHub のリンクを新しいタブで開く

GitHub の本文中のリンクと、ほかのサイトへのリンクを新しいタブで開く Chrome 拡張。

| リンク | 開き方 |
| --- | --- |
| README・Issue・PR・コメントの本文中のリンク | 新しいタブ |
| ほかのサイトへのリンク | 新しいタブ |
| GitHub のメニューやタブ（Issues、Files changed など） | 同じタブ |
| ページ内の見出しへのリンク | 同じタブ |

### 入れ方

手順１. clone する

```
git clone https://github.com/koeda-ta/github-new-tab.git
```

手順２. chrome://extensions を開き、「デベロッパー モード」をオンにする

手順３. 「パッケージ化されていない拡張機能を読み込む」で、clone したフォルダを選ぶ

### 更新

git pull のあと、chrome://extensions でこの拡張の再読み込みを押す。
