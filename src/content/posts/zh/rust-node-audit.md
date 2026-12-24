---
title: '[占位] 审计 Rust 节点客户端教会我的事'
date: 2026-12-10
kind: thought
tags: [rust, security]
summary: 一篇示例长文，可以替换或删除。
cover: /images/sample-cover.svg
---

**这是一篇占位文章**，用来展示长文的样子。写第一篇真正的文章时把它删掉。

正文 17px，行距宽松，单栏宽度约等于一行 35 个汉字，长文章在电脑和手机上都好读。

## 一个小标题

行内代码比如 `eth_getBlockByNumber` 用等宽字体显示，[链接带下划线](https://astro.build)，用唯一的强调色，一眼就能看到。

```rust
use ethers::providers::{Http, Middleware, Provider};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let rpc = Provider::<Http>::try_from("https://example-rpc/")?;
    let block = rpc.get_block_number().await?;
    println!("latest block: {block}");
    Ok(())
}
```

> 引用别人的一句话，左边一条细线，别的都不加。

- 列表保持朴素。
- 没有图标、卡片或边框。
- 只有文字。

每篇文章末尾有标签、另一种语言版本的链接，以及上一篇和下一篇。
