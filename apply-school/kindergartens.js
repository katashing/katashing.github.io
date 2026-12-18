'use strict';

window.KINDERGARTEN_DATA = [
  {
    id: 'kg-peiqiao', schoolNumber: 31, source: 'kindergarten', selected: true,
    name: '深圳培侨信义幼儿园', region: '深圳', district: '龙华区',
    highlight: '深圳香港培侨书院龙华信义幼儿园。2027–2028 学年 9 月入学。',
    website: 'https://www.puikiuxinyi.com/zhaosheng/',
    plan: {
      type: '幼儿园', year: 2027, status: '准备材料',
      applicationStartDate: '2026-12-12', applicationStartSource: 'official', deadlineDate: '2027-03-06',
      applicationUrl: 'https://admission.pkcxys.edu.hk/event/2728KTSAdmission',
      followupText: '准备 K1 入学意向申请，网申先验证联络邮箱。',
      requiredMaterials: '幼儿的 1.5 × 2 英寸彩色近照及身份证明文件副本。',
      optionalMaterials: '最近一学期成绩表、推荐信、活动证明、奖项等成长资料。',
      officialNote: '上传格式与大小以邮箱验证后的表格要求为准。2027–2028 学年拟定学费为人民币 166,000 元，分两期缴付。校方须知所列面试查询日期的年份和星期不一致，准确日期待校方确认。',
      interviewNote: '预计 2027 年 4 月上旬，具体场次按校方通知。',
      tableSummary: {
        dates: [
          { label: '申请开放', text: '2026/12/12', kind: 'notice' },
          { label: '申请截止', text: '2027/3/6', kind: 'deadline' },
          { label: '面试预计', text: '2027 年 4 月上旬', kind: 'plain' },
        ],
        statusNote: '校方已开放报名',
        nextAction: '准备 K1 入学意向申请，网申先验证联络邮箱。',
        notes: ['须备幼儿彩色近照及身份证明副本。'],
      },
    },
    scheduleCheck: {
      status: 'confirmed', checkedAt: '2026-12-18',
      message: '已核对 2027–2028 学年 9 月入学意向申请时间及材料。',
      sources: [{ title: '培侨官方申请须知', url: 'https://admission.pkcxys.edu.hk/event/tc/3068?lang=zh' }],
    },
  },
  {
    id: 'kg-fkl', schoolNumber: 32, source: 'kindergarten', selected: true,
    name: 'FKL 弗瑞德幼儿园', region: '深圳', district: '福田区',
    highlight: '深圳市福田区弗瑞德四季山水幼儿园。位于上梅林龙尾路四季山水花园，属市一级民办非普惠园。',
    address: '深圳市福田区上梅林龙尾路四季山水花园', contact: '0755-83298600',
    plan: {
      type: '民办非普惠幼儿园', status: '待确认',
      followupText: '向园方确认 2027 年秋季招生时间和小班名额。',
      tableSummary: {
        dates: [{ label: '2027 年秋季', text: '招生时间待确认', kind: 'plain' }],
        nextAction: '向园方确认报名时间和小班名额。',
      },
    },
    scheduleCheck: {
      status: 'followup', checkedAt: '2026-12-18',
      message: '园名、园址和电话已核对福田教育网名录。本轮招生时间待园方确认。',
      sources: [{ title: '福田教育网幼儿园名录', url: 'https://www.szftedu.cn/xxgk/tzgg/202607/t20260729_177516.html' }],
    },
  },
  {
    id: 'kg-fangfang', schoolNumber: 33, source: 'kindergarten', selected: false,
    name: '方方幼儿园', region: '', highlight: '园区待确认。',
    plan: {
      status: '备选', followupText: '确认园区后核对招生安排和申请方式。',
      tableSummary: {
        dates: [{ label: '2027 年秋季', text: '招生时间待确认', kind: 'plain' }],
        nextAction: '确认园区后核对招生安排和申请方式。',
      },
    },
  },
];
