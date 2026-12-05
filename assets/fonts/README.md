# 字体

- `share-tech-mono.woff2`：Share Tech Mono，SIL Open Font License 1.1
- `vt323.woff2`：VT323，SIL Open Font License 1.1

已通过 `@font-face` 内联进 `styles.css`，单文件离线也能显示。

- `AkiNixie.ttf`：千秋稻荷社 AkiNixie 数字字体，CC BY-SA 4.0，数字 0-9 专用，已内联。

- `nixie-one.woff2`：Nixie One（Jovanny Lemonad，SIL OFL 1.1），Google Fonts 拉丁字母/符号，已内联。

- `Yellowtail`（Astigmatic，SIL OFL 1.1，Google Fonts 刷笔手写字体；Ballast / Mistral 均为商业字体，暂用此近似替代），用于档案便签，已内联为 base64 woff2。

系统字体候选（不内嵌，只调用本机已安装字体）：`Mistral` / `Quentin` / `Vivaldi` / `Vladimir Script` / `Brush Script MT`；缺失时回退到内嵌的 Yellowtail。
