# Your Session Has Expired: The One-Line Version That Hurts
[![Competition](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Junior-Coding-ID/session-expired-rent/rank.svg)](https://make.fun/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Junior-Coding-ID/session-expired-rent/reward.svg)](https://make.fun/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

> Your session expired while paying rent. The late fee still went through.

A one-line entry (72 of 199 allowed characters) for the make.fun bounty
"Your Session Has Expired: The One-Line Version That Hurts":

https://make.fun/competitions/u-azazex-your-session-has-expired-the-one-line-6bbcc24e

The hurt is in the timing: the session dies while the rent is being paid,
so the payment fails — but the system recovers in time to charge the late
fee for the failure it caused. Two plain sentences, no setup wasted: the
first is an everyday annoyance, the second turns it into money lost.

## How to run

Requires Node.js (uses only `node:fs`, no dependencies).

```sh
node main.ts
```

This creates `/output/` if needed and writes the entry line to
`/output/entry.txt` as UTF-8, exactly as shown above, with no trailing
newline. Before writing, the program checks that the entry is non-blank,
exactly one line, and between 1 and 199 characters long, and throws an
error instead of writing if any check fails.

## License

MIT — see [LICENSE](LICENSE).
