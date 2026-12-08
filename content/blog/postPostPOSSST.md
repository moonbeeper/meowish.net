+++
title = "the magical zola generator bugs (the bug was the whole time myself)"
date = 2026-12-08

[taxonomies]
tags = ["fish"]
project = ["fish"]
+++

this is my own uhh MOOORE summary thingy hhi
<!-- more -->

## what broke

Stupid me couldn't figure out why the **website would load** and always give out a "**NOT FOUND** brich "... IT BROKE because i changed the _zola.toml_ file to have stuff like `render_emoji = true` BUT it was outside the `[markdown]` section. so it obviously failed parsing because it was in the wrong spot

### zola.toml

i like toml but man i do stupid when not reading

### uhh h3

this is an h3

> i love using uhm liek being able to not use stuff like react or svelte for simple stuff like this. A simple blog like this or website really doesn't need that much _mr reactive stuff_ tbh.

## about my projects

i really love suffering a lot wiht my projects. its a reason why i keep choosing the harder way. Like instead of using react, use a _Static Site Generator_ like [Zola](https://www.youtube.com/watch?v=E4WlUXrJgy4). OR even better, making my own frikcing styles usign scss instead of using premade bootstrap or tailwind. I like to suffer a lot and cry and rip my feathers and then see how i finally figure it out to then repeat the whole cycle lmao.

here's a code snippet that shows how i uhh idk:

> src/main.rs

```rust
loop {
    // this is my happy self deprecation loop
    let moonbeeper = Moonbeeper::new().expect("failed to create moonbeeper");
    match moonbeeper.work() {
        Ok(_) => {
            println!("moonbeeper did something!");
        }
        Err(_) => {
            println!("moonbeeper failed to work... we do not care about the error.");
        }
    }
    drop(moonbeeper);
}
// comment
```

## what's next

> **next up:** FINISH THIS WHOLE SSG SITE OMG. emoji: :collision:

space birb:
<figure>
    <img src="https://avatars.githubusercontent.com/u/46693178?v=4" alt="moonbeeper's avatar" width="200">
    <figcaption>he drew this in flipnote. its ugly</figcaption>
</figure>

duck:
<figure>
    <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fnas-national-prod.s3.amazonaws.com%2Fh_apa_2016-a1_2434_4_mottled-duck_don_maccarter_kk_adult-male.jpg&f=1&nofb=1&ipt=da193f67767cf21af55abba3d7395154a253e0606158a34a0a0fb417b477dbe2&ipo=images" alt="duck">
    <figcaption>here is an image of a duck i found in mr duckduckgo</figcaption>
</figure>

## callouts

> funny name haha. taken from [markdown.land](https://markdown.land/markdown-alerts)

> [!NOTE]
> Background information people should see, even when skimming. And i am extending my self to be sure that icons are able to be displayed correctly.

> [!TIP]
> An optional shortcut or a better way to do something.

> [!IMPORTANT]
> Something people must know or do to succeed.

> [!WARNING]
> Something that needs attention right now to avoid problems.

> [!CAUTION]
> A risky action, like one that deletes data or can't be undone.

> i am a callout next to a beautiful [piece of code](https://github.com/denysdovhan/wtfjs#true-is-not-equal--but-not-equal--too)

```js
true == []; // -> false
true == ![]; // -> false

false == []; // -> true
false == ![]; // -> true
```
