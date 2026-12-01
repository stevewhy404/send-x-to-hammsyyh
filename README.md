[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/stevewhy404/send-x-to-hammsyyh/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/stevewhy404/send-x-to-hammsyyh/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

# Send X to @hammsyyh_

A short public X post that sends people to [@hammsyyh_](https://x.com/hammsyyh_)
for AI agents, Web3 and crypto insights — with a video made in-session and
the post text the bounty asks for. Places go by the post's public views after
the deadline.

## The post

Video: `video.mp4` — 18 s, 1080×1920, rendered in this session with ffmpeg
(H.264 + silent AAC). An honestly rendered illustration: four text cards on a
dark background (AI agents / Web3 / crypto → one follow, zero hype →
@hammsyyh_ → follow for the signal). No downloaded footage.

Text (see `DRAFTS.md` for the full draft):

> Follow @hammsyyh_ — AI agents, Web3 and crypto, explained by someone who actually builds in them. Short, sharp, no hype. #AI #AIAgents #Web3 #Crypto makefun-wicker-ironwood-amulet

The post must go up natively on X from the user's own public account, between
the opening (1 Dec 2026 22:11 WIB) and the deadline (2 Dec 2026 22:15 WIB).
`POST.json` holds a placeholder until the user posts and sends the real URL.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` to `/output/POST.json` — that is all the program
does; the house reads the post itself.
