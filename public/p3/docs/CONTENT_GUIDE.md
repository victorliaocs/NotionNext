# P3 素材管理

- `engine/core.js` 的 GROUPS 为实际运行目录；`docs/catalog.json` 是目录备份。
- 每一知识点：`content/cXX-tYY/topic.js`，保留 MITS 现有 videos / labs / notes / quiz / pastpapers / references 结构。
- `quiz` 为四选一，`correct` 为 0–3，`id` 唯一；中英文内容分别存储在 `en` / `zh`。
- `pastpapers` 当前为原创简答题，source 已注明非官方真题；后续可添加授权真题。
- `labs` 的独立 HTML 含 SVG 数学图像、情境切换、预测、揭晓。
- 修改视频 `videos[0].src` 后更新 title / description，删除占位提示。
- `quiz.html?topic=c01-t01` 与教材测评共享题库及本地记录。
- 题库可使用原 MITS/MQBE 工作流程继续编辑，实际导入兼容性需用对应 MQBE 版本验证。
