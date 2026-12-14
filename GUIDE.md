# 龚铁梁学术主页维护说明

## 发布

将解压后包含 index.md 和 _config.yml 的目录内容放到 gong-tl.github.io 仓库根目录。保留仓库原有的 .git 和自定义部署配置。使用 GitHub Pages 的 Jekyll 构建时，发布目录应为仓库根目录。若已配置自定义域名，保留线上生效的 CNAME，上传包中的原文件为空。请勿把独立预览 HTML 当作首页上传。

若安装了 Ruby 与 Bundler，可在仓库根目录运行以下命令本地预览。

```sh
bundle install
bundle exec jekyll serve
```

访问 http://localhost:4000/ 。修改 _config.yml 后重启服务。

## 日常更新

| 修改内容 | 文件 |
| --- | --- |
| 姓名、职称、学校、公开邮箱、头像与学术链接 | _config.yml |
| 简介、研究方向、最新动态、招生与学生 | index.md |
| 论文数据、配图路径和资源链接 | _data/publications.yml |
| 论文展示模板 | _includes/publications.md |
| 会议与期刊审稿 | _includes/services.md |
| 首屏、导航、页脚与访客地图 | _layouts/homepage.html |
| 配色、深色模式和响应式布局 | assets/css/home.css |
| 筛选与默认显示篇数 | assets/js/home.js |
| 首屏曲线 | assets/img/wave.svg |

在 main 下方按时间倒序添加论文。年份取自 conference 字段，写明四位年份。标题包含冒号时使用引号。图片文件名大小写应与路径完全一致。没有链接时相应字段留空。以下为格式示例。

```yaml
  - title: "Paper title"
    authors: "Author A, <strong>Tieliang Gong</strong>"
    conference_short: "Venue"
    conference: "Full venue name, 2026."
    image:
    pdf:
    code:
    page:
    bibtex:
```

新增动态时，复制 index.md 中一条带有 time 的列表项，并同步修改 datetime 和显示的年月。早期动态放在 details 内。获奖条目可添加 gh-award 类。

## 内容复核

- 论文 CoD-MIL 的原始 conference_short 为 IEEE TMI，全称字段却是 IEEE Transactions on Neural Networks and Learning Systems。已保留原值，请按正式出版信息校对。
- 2024 年的 NeurIPS 与 ICML 消息沿用原公开页面的月份，原注释里的月份不同。
- 原 CV 链接未启用，本版也没有公开添加简历入口。GitHub 入口根据站点名指向 https://github.com/gong-tl 。
- 保留原有第三方访客地图。独立预览不加载统计脚本，以免产生测试访问。
- 旧主题样式、示例目录和多语种主题说明保留供参考。当前布局由本地文件控制，无需远程主题。
