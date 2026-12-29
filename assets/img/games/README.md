# 游戏封面放这里

把每款游戏的封面按下面的文件名保存到 `assets/img/games/`（JPG，建议宽度 600–800px，横图更好看；单张不超过 200KB）。

| 文件名 | 游戏 |
| --- | --- |
| `ac-shadows.jpg` | 刺客信条·影 |
| `ac-valhalla.jpg` | 刺客信条·维京 |
| `black-myth-wukong.jpg` | 黑神话·悟空 |
| `tlou2.jpg` | 最后生还者2 |
| `watch-dogs-legion.jpg` | 看门狗3·军团 |
| `far-cry-6.jpg` | Far Cry 6 |
| `cyberpunk-2077.jpg` | 赛博朋克2077 |
| `gushan-duying.jpg` | 孤山独影 |
| `a-way-out.jpg` | 逃出生天 |
| `it-takes-two.jpg` | 双人成行 |
| `ac-odyssey.jpg` | 刺客信条·奥德赛 |
| `ghost-of-tsushima.jpg` | 对马岛之魂 导演剪辑版 |
| `gta5.jpg` | GTA5 |
| `yakuza-hawaii.jpg` | 如龙9·夏威夷 |
| `ac-brotherhood.jpg` | 刺客信条 兄弟会 |
| `ac3.jpg` | 刺客信条 3 |
| `ac4.jpg` | 刺客信条 4 |
| `ac2.jpg` | 刺客信条 2 |
| `ff16.jpg` | 最终幻想16 |
| `persona4.jpg` | 女神异闻录4 P4 |
| `jinchanchan.jpg` | 金铲铲之战 |

说明：

- 某张封面缺失或加载失败时，页面会自动显示该游戏的 emoji 占位，不会报错。
- 想换文件名：改 `assets/js/data.js` 里 `gaming.platforms[].games[].cover` 即可。
- 如果图片是 `.png` / `.webp`，要么转成 jpg，要么同步改 `data.js` 里的后缀。
