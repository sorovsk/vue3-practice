// 文章数据统一放在这里，首页列表与详情页共用，避免两处数据不一致
export const articles = [
  {
    id: 1,
    title: 'Vue3 入门完全指南',
    summary: '从零开始学习 Vue3 组合式 API',
    category: 'Vue',
    date: '2024-05-10',
    content: `
      <h2>为什么学 Vue3？</h2>
      <p>Vue3 是目前最流行的前端框架之一，它易学、灵活、性能出色。</p>
      <h2>组合式 API 的优势</h2>
      <p>相比 Vue2 的选项式 API，组合式 API 让逻辑复用变得简单，代码组织更加灵活。</p>
      <h2>ref 与 reactive</h2>
      <p>ref 适合基本类型数据，reactive 适合对象和数组。但实际开发中推荐统一使用 ref。</p>
    `,
  },
  {
    id: 2,
    title: 'JS 异步编程详解',
    summary: '搞懂 Promise 和 async/await',
    category: 'JavaScript',
    date: '2024-05-08',
    content: `
      <h2>什么是异步？</h2>
      <p>JS 是单线程的，异步操作可以让主线程不阻塞，同时处理网络请求、定时器等任务。</p>
      <h2>Promise 的核心概念</h2>
      <p>Promise 有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败）。</p>
    `,
  },
  {
    id: 3,
    title: 'CSS Grid 布局实战',
    summary: '用 Grid 实现响应式布局',
    category: 'CSS',
    date: '2024-05-05',
    content: `
      <h2>为什么用 Grid？</h2>
      <p>Grid 是二维布局方案，同时控制行和列，适合整体页面骨架与卡片列表。</p>
      <h2>auto-fill 与 minmax</h2>
      <p>grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) 可以让列数随容器宽度自动增减。</p>
    `,
  },
  {
    id: 4,
    title: 'Vue3 响应式原理',
    summary: '深入理解 ref 和 reactive',
    category: 'Vue',
    date: '2024-05-03',
    content: `
      <h2>Proxy 代理</h2>
      <p>Vue3 用 Proxy 拦截对象的读取与赋值，从而在数据变化时精确触发视图更新。</p>
      <h2>依赖收集</h2>
      <p>渲染时访问过的数据会被记录为依赖，数据变更时只通知真正用到它的组件重新渲染。</p>
    `,
  },
  {
    id: 5,
    title: 'Flexbox 完全指南',
    summary: '一文学会弹性布局',
    category: 'CSS',
    date: '2024-05-01',
    content: `
      <h2>主轴与交叉轴</h2>
      <p>flex 容器通过 flex-direction 决定主轴方向，justify-content 控制主轴对齐，align-items 控制交叉轴对齐。</p>
      <h2>常用场景</h2>
      <p>导航栏、居中对齐、等宽按钮组，都是 Flexbox 的典型用法。</p>
    `,
  },
]

export function findArticle(id) {
  return articles.find(a => a.id === Number(id))
}
