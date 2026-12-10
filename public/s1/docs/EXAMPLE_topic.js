// 仅供作者参考：不是正式课程内容，不会自动加载。
// 复制所需字段到目标 topic.js，保留对应的目录 ID。
window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT['c01-t03'] = {
  videos: [
    {title:{en:'Histograms',zh:'直方图'},type:'mp4',src:'CIE9709-S1-C01-T03_BI.mp4',description:{en:'Bilingual lesson',zh:'双语教学视频'}}
  ],
  labs: [
    {title:{en:'Histogram experiment',zh:'直方图实验'},src:'lab01.html',embed:true,description:{en:'Explore class widths.',zh:'探索组距。'}}
  ],
  notes: {
    en: String.raw`<h3>Key formula</h3><p>Frequency density = \(\frac{\text{frequency}}{\text{class width}}\).</p>`,
    zh: String.raw`<h3>核心公式</h3><p>频数密度 = \(\frac{\text{频数}}{\text{组距}}\)。</p>`
  },
  quiz: [
    {id:'q01',question:{en:'A class has frequency 12 and width 3. What is the frequency density?',zh:'某组的频数为12，组距为3，频数密度为多少？'},options:['3','4','9','36'],correct:1,explanation:{en:'12 divided by 3 equals 4.',zh:'12 除以 3 等于 4。'}}
  ],
  pastpapers: [
    {title:{en:'Authorised question file',zh:'获准使用的试题'},source:'Replace with actual paper reference / 替换为真实出处',src:'question.pdf',solution:'solution.html'}
  ],
  references: []
};
