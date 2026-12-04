# 六边形区块编辑器

**打开：[tools/hex-editor.html](../tools/hex-editor.html)**（双击 HTML 即可）。

## 用法

- 先点上方颜色按钮选择画笔（U 乌萨斯 / V 维多利亚 / K 谢拉格 / 橡皮），再左键点六边形涂色
- 右键点六边形：直接清空
- 右侧会实时生成 `MAP_HEX_MASK` 数组
- 「复制 MAP_HEX_MASK」或「下载 mask.txt」
- 把结果发给我，或替换 `src/data/map.ts` 里的 `MAP_HEX_MASK`，然后运行：
  ```
  node build.mjs
  node bundle.mjs
  node tools/make-site.mjs
  ```

## 网格约定

- 13 行 × 18 列
- 第 r 行中心：`y = 46 + r * 45`
- 第 c 列中心：`x = 240 + c * 51.96`（奇数行右移半格）
- `U` 乌萨斯、`V` 维多利亚、`K` 谢拉格、`.` 空

## 注意

- 只改国家六边形范围
- 城市点、连线、历史新建/毁灭、公爵领仍按各自坐标
- 改完后如果城市点落到范围外，当前标记仍在，但不再有国家底色，适合边界地点

## 预览

![编辑器界面](hex-editor-preview.png)
