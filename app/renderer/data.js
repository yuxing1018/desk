/* 个人数据（只在本人桌面版 / 本机 App 里用，不发布） */
window.SEED = (function () {
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const day = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return ymd(d);
  };

  const boards = [
    {
      id: 'walkthrough', name: '走查', tone: 'lavender',
      desc: '热点榜内容走查 · 规范与日常',
      links: [
        {
          id: 'l-rule', title: '走查规范（若冰）',
          url: 'https://trip.larkenterprise.com/docx/JsCNoxv3Dx9W6Nc12EKnbb',
          desc: '截图里这条链接被便笺卡片截断了，点"编辑"把完整地址粘进来即可。',
          incomplete: true
        }
      ]
    },
    {
      id: 'inspection', name: '巡检', tone: 'mist',
      desc: '巡检表 / 巡检看板 / 说明文档',
      links: [
        {
          id: 'l-insp-table', title: '巡检表',
          url: 'https://trip.larkenterprise.com/wiki/MRU5wOttWiFtOMkKBDYcIz9FneS?table=tbl9Uv0iHL6tmyXm&view=vewN6F0oeh',
          desc: '多维表格 · tbl9Uv0iHL6tmyXm / vewN6F0oeh'
        },
        {
          id: 'l-insp-board', title: '巡检看板',
          url: 'http://xiaobang.ctripcorp.com/chengxiaobang/site/0b7e71ca9b04e1fd99658078f34dcd7f/#/overview',
          desc: '准确率与问题分布看板'
        },
        {
          id: 'l-insp-doc', title: '巡检看板文档',
          url: 'https://trip.larkenterprise.com/docx/Gyged9EDzobimTxOAHhcgqHunoq',
          desc: '看板口径说明'
        }
      ]
    },
    {
      id: 'ugc', name: 'UGC 视频', tone: 'blush',
      desc: 'UGC / AIGC 视频抽检，按批次页签',
      links: []
    },
    {
      id: 'aivideo', name: 'AI 视频', tone: 'mint',
      desc: 'AI 视频覆盖与评测',
      links: [
        {
          id: 'l-ai-cover', title: 'AI 视频覆盖',
          url: 'https://trip.larkenterprise.com/base/OjVUb',
          desc: '截图只到 base/OjVUb，点"编辑"补全后半段 token。',
          incomplete: true
        }
      ]
    },
    {
      id: 'docs', name: '通用文档', tone: 'cream',
      desc: '主文档 / SOP / 打捞词表',
      links: [
        {
          id: 'l-main-doc', title: '热点频道主文档',
          url: 'https://trip.larkenterprise.net/wiki/Ux08wHidJion1aklxZycbTicnZe',
          desc: '频道总纲'
        },
        {
          id: 'l-sop', title: '过期 SOP（书禾）',
          url: 'https://trip.larkenterprise.com/wiki/AjsWwHEbji53Kxkcm7ucIqJenpc',
          desc: '过期内容判定与处理流程'
        }
      ]
    },
    {
      id: 'special', name: '专项', tone: 'sand',
      desc: '日历维护 / 交接任务 / 打分表',
      links: [
        {
          id: 'l-calendar', title: '日历维护（更新至 4–5 月）',
          url: 'https://trip.larkenterprise.com/base/A7vObue3lae9VOszLmccBQWMn41?table=tblRY2Q8CH6uP4Y7&view=vewkwdqpqK',
          desc: '多维表格 · tblRY2Q8CH6uP4Y7'
        }
      ]
    }
  ];

  const notes = [
    { id: 'n-urs', text: 'URS 问卷分析', tag: '短期任务', prio: 'P0', boardId: 'special', tone: 'lavender', date: day(0) },
    { id: 'n-weekly', text: '走查周报更新（本周）', tag: '短期任务', prio: 'P0', boardId: 'walkthrough', tone: 'cream', date: day(0) },
    { id: 'n-national', text: '国庆过期文案打捞', tag: '短期任务', prio: 'P1', boardId: 'walkthrough', tone: 'sand', date: day(0) },
    {
      id: 'n-insp-clean', text: '巡检清理 10/9–10/16 · 遗留 700 + 200 条', tag: '短期任务', prio: 'P1',
      boardId: 'inspection', tone: 'mist', date: day(0),
      url: 'https://trip.larkenterprise.com/wiki/MRU5wOttWiFtOMkKBDYcIz9FneS?table=tbl9Uv0iHL6tmyXm&view=vewN6F0oeh'
    },
    { id: 'n-dict', text: '书禾文档打捞词更新', tag: '短期任务', prio: 'P2', boardId: 'docs', tone: 'cream', date: day(0) },
    { id: 'n-lang', text: '多语言问题清理（200 条）', tag: '短期任务', prio: 'P2', boardId: 'special', tone: 'mint', date: day(0) },
    {
      id: 'n-cal-maintain', text: '日历维护 · 更新至 4–5 月', tag: '长期任务', prio: '',
      boardId: 'special', tone: 'blush', date: day(0),
      url: 'https://trip.larkenterprise.com/base/A7vObue3lae9VOszLmccBQWMn41?table=tblRY2Q8CH6uP4Y7&view=vewkwdqpqK'
    },
    {
      id: 'n-ai-cover', text: 'AI 视频覆盖', tag: '长期任务', prio: '',
      boardId: 'aivideo', tone: 'mint', date: day(0),
      url: 'https://trip.larkenterprise.com/base/OjVUb', incomplete: true
    },
    {
      id: 'n-hand-1', text: '交接 · 计分表配置（数据仪表盘 / 积分表 / 右上角自动化）', tag: '交接', prio: '',
      boardId: 'special', tone: 'paper', date: day(0)
    },
    {
      id: 'n-hand-2', text: '交接 · 热点质量 SQL 拉数（精运营 / 通晒；走查 case 统计底部的总结分析、趋势数据）', tag: '交接', prio: '',
      boardId: 'special', tone: 'paper', date: day(0)
    },

    { id: 'n-d1', text: '巡检清理日常 180 条', tag: '短期任务', prio: '', boardId: 'inspection', tone: 'mist', date: day(-1), done: true },
    { id: 'n-d2', text: '敏感图片复核 200 条', tag: '短期任务', prio: '', boardId: 'inspection', tone: 'blush', date: day(-1), done: true },
    { id: 'n-d3', text: '错别字修改 100 条', tag: '短期任务', prio: '', boardId: 'walkthrough', tone: 'cream', date: day(-2), done: true },
    { id: 'n-d4', text: '走查 case 统计 · 总结分析数据', tag: '短期任务', prio: '', boardId: 'walkthrough', tone: 'sand', date: day(-2), done: true },
    { id: 'n-d5', text: '多语种问题清理 200 条（进行中）', tag: '短期任务', prio: 'P2', boardId: 'special', tone: 'mint', date: day(-3) },
    { id: 'n-d6', text: '周会 · 走查质量回顾', tag: '', prio: '', boardId: 'walkthrough', tone: 'lavender', date: day(1) }
  ];

  return {
    version: 1,
    boards: boards,
    notes: notes,
    profile: { name: '沈玉星', role: '热点内容运营', org: 'CTRIP · HOTSPOT CONTENT', photo: '' },
    meta: { updatedAt: Date.now() }
  };
})();
