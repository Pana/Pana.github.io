---
title: '[Placeholder] What auditing a Rust node client taught me'
date: 2026-12-10
kind: thought
tags: [rust, security]
summary: A sample long post. Replace or delete it.
cover: /images/sample-cover.svg
---

**This is a placeholder post** that shows how a long post looks. Delete it when you write your first real one.

Body text is 17px with a generous line height, in one column about 65 characters wide, so long essays stay easy to read on a laptop or a phone.

## A section heading

Inline code such as `eth_getBlockByNumber` uses a monospaced font, and [links are underlined](https://astro.build) in the one accent color so they are easy to spot.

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

> A quoted line from someone else, set off by a thin rule and nothing more.

- Lists stay plain.
- No icons, cards or boxes.
- Just the words.

Each post ends with its tags, a link to the same post in the other language, and the next and previous posts.
