// 入口：从歌曲注册表（songs/index.ts）取歌，交给通用学习页渲染。
// 选歌是顶部一行紧凑的「当前歌曲」入口（SongPicker），点开是可搜索、
// 按语言筛选、带每首已会进度的列表面板；歌曲再多也不占歌词区高度，
// 新增歌曲注册后自动出现在列表里。见 songs/README.md。
// 切歌时 SongLearner 以 song.id 为 key 整体重挂：播放器、缓存、慢读状态
// 都按新歌重新初始化，「已会」进度按歌曲 id 命名空间隔离。

import { useState } from "react";
import { SONGS } from "./songs";
import { SongLearner } from "./player/SongLearner";
import { SongPicker } from "./SongPicker";

export function App() {
  const [songId, setSongId] = useState(SONGS[0]?.id ?? "");
  const song = SONGS.find((s) => s.id === songId) ?? SONGS[0];
  if (!song) return null;

  return (
    <>
      {SONGS.length > 1 && (
        <div className="bg-[var(--bg)] px-3 pt-safe">
          <div className="py-2">
            <SongPicker songs={SONGS} current={song} onSelect={setSongId} />
          </div>
        </div>
      )}
      <SongLearner key={song.id} song={song} />
    </>
  );
}
