// 青养 · 项目说明页：说明作品是什么、有什么功能、怎么运行、源码在哪
import { esc } from '../lib/dom.js';

export const REPO_URL = 'https://github.com/zhaoqingyun122/qingyang';
export const DEMO_URL = 'https://zhaoqingyun122.github.io/qingyang/';

const MODULES = [
  { icon: '🏔', name: '① 首页 · 物质鉴别', desc: '40 种药食同源物质：拍照辅助鉴别、按外形特征逐项筛选，详情含性味归经、功效、成人/青少年分龄参考量与用药禁忌。' },
  { icon: '🩺', name: '② 身体状况 · 药膳', desc: '选一个身体小信号，或用自己的话描述，得到适用物质、对症药膳与泡茶配方，并附就医导航。' },
  { icon: '💬', name: '③ 药膳社区', desc: '记录自己做了哪道药膳、感觉如何，支持浏览、点赞、按药膳/物质筛选。' },
  { icon: '🗂', name: '④ 数据与设置', desc: '数据只保存在本机浏览器，支持备份导出、恢复、立即保存与重新初始化。' },
];

const FEATURES = [
  ['药材/药膳配图', '按条目 id 配真实图片，缺图自动回退示意图，认药更直观。'],
  ['今日时令', '定位获取实时天气并按天气推荐药膳；同时按二十四节气推荐当季药膳与典籍出处。'],
  ['按情况搜药膳', '不必对着预设症状找——「最近总失眠、口也干」这样的描述也能找到对应药膳，并给出推荐理由与文献出处。'],
  ['分龄参考量', '成人、青少年剂量分列展示，儿童在此基础上再减半并建议咨询医师。'],
  ['可安装 · 离线可用', 'PWA 安装到桌面，断网时可继续查看已缓存的页面与图片。'],
  ['数据不出本机', '无账号、无后端、不上传，所有记录保存在浏览器 IndexedDB 中。'],
];

export function renderAbout(view) {
  view.innerHTML = `<div class="about">
    <section class="about-hero">
      <span class="about-badge">《人工智能基础与应用》课程作品</span>
      <h1>青养 · 食疗健康生活</h1>
      <p class="about-lead">一个完全离线运行、数据只保存在本机的药食同源 / 药膳 Web 应用——先认清「这是什么」，再想「怎么吃」。</p>
      <div class="row-actions">
        <a class="btn btn-primary" data-link href="/">进入应用 →</a>
        <a class="btn btn-ghost" href="${REPO_URL}" target="_blank" rel="noopener">GitHub 仓库 ↗</a>
        <a class="btn btn-ghost" href="${DEMO_URL}" target="_blank" rel="noopener">在线演示 ↗</a>
      </div>
    </section>

    <section class="panel">
      <h2>这个作品解决什么问题</h2>
      <p>药食同源物质在外观上很容易混淆——怀山药与普通菜山药、杭白菊与野菊花，认错品种，性味和用量都会偏；网络上的食疗信息零散、剂量口径不一；
      家庭烹调时还常常拿不准成人、孩子分别该吃多少。青养把「<b>鉴别 → 剂量 → 药膳 → 记录</b>」串成一个闭环，帮助家庭把食疗调理做得更稳、更安心。</p>
    </section>

    <section class="panel">
      <h2>四个模块</h2>
      <div class="about-grid">
        ${MODULES.map((m) => `<div class="about-card"><b>${m.icon} ${esc(m.name)}</b><span>${esc(m.desc)}</span></div>`).join('')}
      </div>
    </section>

    <section class="panel">
      <h2>特色能力</h2>
      <div class="about-grid">
        ${FEATURES.map(([t, d]) => `<div class="about-card"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}
      </div>
    </section>

    <section class="panel">
      <h2>技术实现</h2>
      <p>零第三方依赖的纯前端：原生 HTML / CSS / ES Modules，无框架、无构建步骤；IndexedDB 负责本地持久化（不可用时降级 localStorage）；
      Service Worker 采用 network-first 策略，在线取新、断网回退缓存。节气用天文近似公式离线计算，天气接口不可用时自动降级为按时令推荐。
      项目配套静态自测 690 项与浏览器端到端测试 116 项，全部通过。</p>
    </section>

    <section class="panel">
      <h2>怎么运行</h2>
      <ol class="about-steps">
        <li>双击 <code>启动青养.cmd</code>（有窗口）或 <code>启动青养.vbs</code>（无黑窗口）：自动启动本地服务并打开浏览器。</li>
        <li>也可以直接双击 <code>index.html</code>：无需任何环境即可使用（摄像头等少数能力可能受限）。</li>
        <li>在线版即本页所在站点；数据保存在你自己的浏览器里，换电脑前请在「数据与设置」导出备份。</li>
      </ol>
    </section>

    <section class="panel about-links">
      <h2>源码与文档</h2>
      <p>完整源代码、运行说明与制作说明都在 GitHub 仓库中：</p>
      <div class="row-actions">
        <a class="btn btn-primary" href="${REPO_URL}" target="_blank" rel="noopener">打开 GitHub 仓库 ↗</a>
        <a class="btn btn-ghost" href="${REPO_URL}#readme" target="_blank" rel="noopener">查看 README（运行/制作说明）↗</a>
      </div>
      <p class="small muted">本作品为课程学习项目：所有剂量均为家庭日常参考量，不替代医生诊断与处方；慢性病患者、孕产妇、婴幼儿及过敏体质请先咨询医师或药师。</p>
    </section>
  </div>`;
}