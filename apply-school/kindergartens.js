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
    id: 'kg-fangfang', schoolNumber: 33, source: 'kindergarten', selected: false,
    name: '方方幼儿园', region: '深圳', district: '园区待确认',
    highlight: '深圳查到福田和南山两个可能对应的园区。',
    campuses: [
      {
        name: '福田方方乐趣幼儿园',
        address: '园方通知的新址为深圳市福田区泰然广场，地图可定位滨河大道 9309 号',
        mapAddress: '深圳市福田区滨河大道9309号泰然广场', mapLabel: '福田园地图',
        contact: '园方办公室 0755-23810830',
        note: '园方 2026 年 6 月 30 日通知确认从秋季学期搬迁，继续提供校车。通知未列楼栋和入口。2027 年招生及收费待园方公布。',
      },
      {
        name: '南山方方乐趣幼儿中心',
        address: '登记地址为南山区招商街道海月社区工业八路 123 号天骄华庭 2、3、4 号楼二层 02、05、06',
        mapAddress: '深圳市南山区工业八路123号天骄华庭', mapLabel: '南山园地图',
        contact: '名录电话 0755-26680993',
        fee: '2025 年审计披露保教费 9,800 元／月，伙食费 500 元／月',
        note: '本轮招生及收费待核实。',
      },
    ],
    plan: {
      status: '备选', followupText: '先确认要跟进福田还是南山，再核对现址、2027 年秋季招生和小班名额。',
      officialNote: '福田园原址为金地海景花园金地十路 21 号。园方迁址通知介绍新园有户外活动场地、多功能活动室、绘本馆和美工室。福田区教育局幼儿园管理咨询为 0755-23803659。南山园的 2025 年审计报告载明为 3–6 岁全日制幼儿园，经南山区教育局公布该年度年检合格。审计所列办学许可证期限至 2026 年 7 月 15 日，后续续期情况待核实。',
      tableSummary: {
        dates: [{ label: '2027 年秋季', text: '招生时间待确认', kind: 'plain' }],
        nextAction: '确认福田或南山园区，核对现址和小班招生。',
      },
    },
    scheduleCheck: {
      status: 'followup', checkedAt: '2026-12-18',
      message: '福田园新址按 2026 年 6 月 30 日园方搬迁通知记录。南山园另有独立登记地址。拟跟进园区及本轮招生安排待确认。',
      sources: [
        { title: '福田区教育局 2025 年名录（旧址及电话）', url: 'https://www.szftedu.cn/gk/xxxx/202302/P020250411596232740769.pdf#page=7' },
        { title: '福田旧址交接报道', url: 'https://www.dutenews.com/n/article/10642561' },
        { title: '福田方方幼儿园搬迁通知原图', url: 'https://inews.gtimg.com/om_bt/OnKuzcgLBkckyyJT02mPyyl6XHi0IT-fnbFfV8chupyT8AA/0' },
        { title: '刊载园方搬迁通知的报道', url: 'https://news.qq.com/rain/a/20260723A0BLZO00' },
        { title: '福田区教育局幼儿园管理联系方式', url: 'https://www.szft.gov.cn/bmxx/qjyj/jgzn/lxfs/content/post_13051504.html' },
        { title: '南山区教育局公示审计报告（登记地址及历史收费）', url: 'https://www.szns.gov.cn/attachment/1/1709/1709559/12770424.pdf#page=13' },
        { title: '南山区教育局年检公告', url: 'https://www.szns.gov.cn/nsqjyj/gkmlpt/content/12/12870/post_12870605.html' },
        { title: '南山园电话名录', url: 'https://m.bendibao.com/wangdian/dian/6254759.shtm' },
      ],
    },
  },
];
