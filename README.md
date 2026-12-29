# makefun-reverse-lines-1230

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) [![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Chi1111111/makefun-reverse-lines-1230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) [![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Chi1111111/makefun-reverse-lines-1230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverse the order of lines. Only LF ends a line; CR is part of the line
content and is preserved. Empty input produces empty output.

## Run

Reads the sole `.in` file in `$MAKEFUN_INPUT_DIR` (default `/input`) and
writes `$MAKEFUN_OUTPUT_DIR/<same-id>.out` (default `/output`), plus
`output.txt` and `entry.txt` copies. With no input it uses a built-in sample.

```sh
node --experimental-strip-types main.ts
```

Example: `a`, empty line -> empty line, `a`.

## Edge cases

A trailing LF ends the last line without adding an empty one; a final
line without LF still counts and gains an LF in the output. Spaces, tabs,
control characters, NUL and BOM are preserved.

## License

MIT
