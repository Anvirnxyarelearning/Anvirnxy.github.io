# 音乐音源

当前已接入 60 首真实音源，播放器默认显示全部歌曲，上方随机选曲播放。

如需继续添加：

1. 把 MP3 / M4A / WAV / FLAC 文件放进本文件夹。
2. 在 `assets/js/data.js` 的 `music.tracks` 数组里追加：
   ```js
   { id: "t61", title: "歌名", artist: "歌手", src: "assets/audio/文件名.mp3" }
   ```
3. 如果需要按心情分类，再把 `t61` 加进对应 `music.moods[].trackIds`。

路径会相对 `hobbies/music.html` 自动解析为 `../assets/audio/...`。也支持合法的 `https://` 音频直链。
