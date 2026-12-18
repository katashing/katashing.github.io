'use strict';

window.KINDERGARTEN_DATA = [
  {
    id: 'kg-peiqiao', schoolNumber: 31, source: 'kindergarten', selected: true,
    name: '深圳培侨信义幼儿园', region: '深圳', district: '龙华区',
    highlight: '深圳香港培侨书院龙华信义幼儿园。设 PN、K1 至 K3，采用双语及探究式学习。2027–2028 学年 9 月入学。',
    address: '深圳市龙华区致远北路 1 号（学校校区）', contact: '0755-2813 1111',
    website: 'https://www.puikiuxinyi.com/zhaosheng/',
    plan: {
      type: '幼儿园', year: 2027, status: '准备材料',
      applicationStartDate: '2026-12-12', applicationStartSource: 'official', deadlineDate: '2027-03-06',
      applicationUrl: 'https://admission.pkcxys.edu.hk/event/2728KTSAdmission',
      followupText: '准备 K1 入学意向申请，网申先验证联络邮箱。',
      requiredMaterials: '幼儿的 1.5 × 2 英寸彩色近照及身份证明文件副本。',
      optionalMaterials: '最近一学期成绩表、推荐信、活动证明、奖项等成长资料。',
      admissionEmail: 'admissionkg@puikiuxinyi.edu.hk',
      fee: '2027–2028 学年拟定学费 166,000 元，分两期。',
      officialNote: 'K1 按香港或国际升学方向为 2024 年出生，按内地升学方向为 2023 年 9 月 1 日至 2024 年 8 月 31 日出生。学校总机工作日 08:00–17:00 可转 8001、8002 或 8003。园所入口以校方指引为准。上传格式与大小以邮箱验证后的表格要求为准。校方须知所列面试查询日期的年份和星期不一致，准确日期待校方确认。',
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
      message: '已核对 2027–2028 学年 9 月入学意向申请、材料、园所课程和校区联系方式。',
      sources: [
        { title: '培侨官方申请须知', url: 'https://admission.pkcxys.edu.hk/event/tc/3068?lang=zh' },
        { title: '学校官网幼儿园介绍', url: 'https://www.puikiuxinyi.com/Kindergarten/' },
        { title: '学校官网校址和电话', url: 'https://www.puikiuxinyi.com/contact/' },
      ],
    },
  },
  {
    id: 'kg-fkl', schoolNumber: 32, source: 'kindergarten', selected: true,
    name: 'FKL 弗瑞德幼儿园', region: '深圳', district: '福田区',
    highlight: '深圳市福田区弗瑞德四季山水幼儿园。2011 年 7 月设立，属市一级民办非普惠园。',
    address: '深圳市福田区上梅林龙尾路四季山水花园', contact: '0755-83298600',
    plan: {
      type: '民办非普惠幼儿园', status: '待确认',
      fee: '福田教育网 2026 年 7 月名录备案保教费 12,000 元／月。2027 年收费待园方公布。',
      followupText: '向园方确认 2027 年秋季招生时间和小班名额。',
      tableSummary: {
        dates: [{ label: '2027 年秋季', text: '招生时间待确认', kind: 'plain' }],
        nextAction: '向园方确认报名时间和小班名额。',
      },
    },
    scheduleCheck: {
      status: 'followup', checkedAt: '2026-12-18',
      message: '园名、园址、联系电话、园所类别和保教费备案已核对 2026 年 7 月福田教育网名录第 146 项。2027 年秋季招生时间、小班学位及实际收费待园方确认。',
      sources: [{ title: '福田教育网幼儿园名录', url: 'https://www.szftedu.cn/xxgk/tzgg/202607/t20260729_177516.html' }],
    },
  },
  {
    id: 'kg-fangfang', schoolNumber: 33, source: 'kindergarten', selected: true,
    name: '福田方方乐趣幼儿园', region: '深圳', district: '福田区',
    highlight: '深圳市福田区方方乐趣幼儿园。园方通知 2026 年秋季迁至泰然广场，继续提供校车。属民办非普惠园。',
    address: '深圳市福田区滨河大道 9309 号泰然广场', contact: '0755-23810830',
    plan: {
      type: '民办非普惠幼儿园', status: '备选', fee: '2027 年收费待园方公布。',
      followupText: '核对 2027 年秋季报名时间、小班名额及入园入口。',
      officialNote: '园方 2026 年 6 月 30 日通知称搬迁已获教育主管部门批准。滨河大道 9309 号为泰然广场地图定位，园方通知未列楼栋和入口。新园有户外活动场地、多功能活动室、绘本馆和美工室。原园址为金地海景花园金地十路 21 号。',
      tableSummary: {
        dates: [{ label: '2027 年秋季', text: '招生时间待确认', kind: 'plain' }],
        statusNote: '已选定福田园',
        nextAction: '核对秋季报名时间、小班名额及入园入口。',
      },
    },
    scheduleCheck: {
      status: 'followup', checkedAt: '2026-12-18',
      message: '家长选定福田园。现址和电话依据园方搬迁通知，2027 年秋季招生安排待园方公布。',
      sources: [
        { title: '福田方方幼儿园搬迁通知原图', url: 'https://inews.gtimg.com/om_bt/OnKuzcgLBkckyyJT02mPyyl6XHi0IT-fnbFfV8chupyT8AA/0' },
        { title: '福田区教育局 2025 年园所名录', url: 'https://www.szftedu.cn/gk/xxxx/202302/P020250411596232740769.pdf#page=7' },
        { title: '福田区教育局幼儿园管理联系方式', url: 'https://www.szft.gov.cn/bmxx/qjyj/jgzn/lxfs/content/post_13051504.html' },
      ],
    },
  },
];
