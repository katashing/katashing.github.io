'use strict';
(() => {
  const DATA=window.SCHOOL_DATA;
  const KINDERGARTENS=window.KINDERGARTEN_DATA??[];
  const isKindergarten=s=>s.source==='kindergarten';
  const scheduleCheckFor=s=>s.scheduleCheck??window.SCHEDULE_CHECK_DATA?.schools?.[s.id];
  const TRAVEL_SETTINGS={queueMin:15,queueMax:15,trafficBuffer:15};
  const STATUSES=['备选','待确认','待开放','已开放，待报名','暂无学位','暂缓报名','本轮暂不推进','准备材料','待递交','已提交','待笔试','获邀笔试','本次不参加笔试','已笔试','待面试','面试中','录取','候补','未录取','不再申请'];
  const APPLYING_STATUSES=new Set(['准备材料','待递交','已提交','待笔试','获邀笔试','已笔试','待面试','面试中','候补']);
  const isApplying=r=>r.selected&&APPLYING_STATUSES.has(r.status);
  const isNoLongerApplying=r=>r.status==='不再申请';
  const isDeferred=(s,r)=>s.id==='sz03'&&r.status==='暂缓报名';
  const isMainland=s=>s.region==='深圳';
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const dateText=date=>date?date.replace(/-/g,'.'):'';
  const diffDays=date=>Math.round((new Date(date+'T00:00:00')-new Date(today()+'T00:00:00'))/86400000);
  const reminder=date=>{const n=diffDays(date);return n<0?`已过 ${-n} 天`:n===0?'今天':`还有 ${n} 天`;};
  const linkedScope=()=>({ '#calendar':'calendar', '#kindergarten':'kindergarten', '#retained-records':'selected' }[location.hash]??'mainland');
  let scope=linkedScope();
  const inPrimaryScope=s=>scope==='mainland'?isMainland(s):scope==='selected'?s.selected&&!isMainland(s):s.source!=='selected'&&!isMainland(s);
  const schoolsInScope=()=>scope==='kindergarten'?KINDERGARTENS:DATA.filter(inPrimaryScope);
  const recordFor=s=>{
    const travel=window.TRAVEL_DATA?.schools?.[s.id];
    return {selected:s.selected,status:s.plan?.status??(s.selected?'待确认':'备选'),submission:s.plan?.submissionDate??'',applicationStart:s.plan?.applicationStartDate??'',deadline:s.plan?.deadlineDate??'',assessment:s.plan?.assessmentDate??'',openDay:s.plan?.openDayDate??'',followup:s.plan?.followupDate??'',followupText:s.plan?.followupText??'',teacherNote:s.plan?.teacherNote??'',officialNote:s.plan?.officialNote??'',applicationUrl:s.plan?.applicationUrl??'',contact:s.contact??[travel?.phone,travel?.phoneNote].filter(Boolean).join(' · '),website:s.website??travel?.website??'',notes:s.plan?.notes??''};
  };
  const assessmentText=p=>{const text=p?.assessmentText?.replace(/^入选者/,'')??'';return text&&/[0-9]月/.test(text)?`${p.assessmentYear??p.year}年${text}`:text;};
  const confirmedAssessment=(s,r)=>Boolean(r.assessment&&(s.plan?.assessmentCompleted===true||r.status==='获邀笔试'||(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.plan?.assessmentTime??'')&&s.plan?.assessmentSource)));
  const notAttendingAssessment=s=>s.plan?.assessmentAttendanceDecision==='not_attending_this_session';
  const assessmentCompleted=s=>s.plan?.assessmentCompleted===true;
  const assessmentLabel=s=>assessmentCompleted(s)?'原笔试安排（已完成）':notAttendingAssessment(s)?'原笔试安排（本次不参加）':'笔试';
  const assessmentDateTime=(s,r)=>`${dateText(r.assessment)}${s.plan?.assessmentWeekday?`（${s.plan.assessmentWeekday}）`:''}${s.plan?.assessmentTime?`${s.plan.assessmentWeekday?'':' '}${s.plan.assessmentTime}`:''}`;
  const assessmentScheduleText=(s,r)=>[assessmentDateTime(s,r),s.plan?.assessmentSession].filter(Boolean).join(' ');
  const assessmentFacts=s=>[['考试科目',s.plan?.assessmentSubjects],['备考要点',s.plan?.assessmentPreparationNote],['考试时长',s.plan?.assessmentDuration],['携带物品',s.plan?.assessmentItems],['考试地点',s.plan?.assessmentLocation],['安排来源',s.plan?.assessmentSource]].filter(([,value])=>value);
  const conflictSchool=c=>c.schoolName??DATA.find(s=>s.id===c.schoolId)?.name??'另一所学校';
  const conflictChoiceName=c=>c?.selectedSchoolId==='north05'?'于良发':DATA.find(s=>s.id===c?.selectedSchoolId)?.name??'已选学校';
  const conflictReschedule=c=>c?.rescheduleAvailable===false?'两校均无法更改笔试时间':'';
  const assessmentConflictSummary=s=>{const c=s.plan?.assessmentConflict;return c?[`与${conflictSchool(c)} ${[dateText(c.date),c.time].filter(Boolean).join(' ')}${c.overlapConfirmed===false?'同日安排（时段重叠待确认）':c.scheduleOnly?'笔试排期冲突':'笔试时间冲突'}`,c.note].filter(Boolean).join('；'):'';};
  function assessmentConflictCard(s){
    const c=s.plan?.assessmentConflict;if(!c)return '';
    const decided=Boolean(c.decisionResolved&&c.selectedSchoolId);
    return `<div class="assessment-conflict${decided?' assessment-conflict-decided':''}"><strong>${decided?c.scheduleOnly?`择校已确认 · ${esc(conflictChoiceName(c))}`:`考试冲突 · 已选择${esc(conflictChoiceName(c))}`:c.overlapConfirmed===false?'同日安排 · 时段待确认':c.scheduleOnly?'笔试排期冲突':'考试时间冲突'}</strong><span>${esc(assessmentConflictSummary(s))}</span>${!c.note&&conflictReschedule(c)?`<span>${esc(conflictReschedule(c))}</span>`:''}<b>${esc(c.decisionStatus??(decided?c.scheduleOnly?`已选择${conflictChoiceName(c)}`:`已选择参加${conflictChoiceName(c)}笔试`:'待家长选择参加哪一场'))}</b>${c.source?`<small>冲突来源：${esc(c.source)}</small>`:''}${decided&&c.decisionSource?`<small>选择来源：${esc(c.decisionSource)}</small>`:''}</div>`;
  }
  const tableSummaryFor=s=>Array.isArray(s.plan?.tableSummary?.dates)?s.plan.tableSummary:null;
  const shortSchoolName=id=>({sz01:'深圳培侨',tp04:'大埔旧墟',tp01:'宝湖道',north03:'嘉福荣真',north05:'于良发',north08:'凤溪第一'}[id]??DATA.find(s=>s.id===id)?.name??'另一所学校');
  function compactConflictCard(s){
    if(assessmentCompleted(s))return '';
    const c=s.plan?.assessmentConflict;if(!c)return '';
    const decided=Boolean(c.decisionResolved&&c.selectedSchoolId);
    const text=decided?`已选择${shortSchoolName(c.selectedSchoolId)}`:c.overlapConfirmed===false?`与${shortSchoolName(c.schoolId)}同日，时段冲突待确认；继续跟进`:`与${shortSchoolName(c.schoolId)}${c.scheduleOnly?'同日':'冲突'}，待确认`;
    return `<div class="table-conflict${decided?' table-conflict-decided':''}">${esc(text)}</div>`;
  }
  function summaryDateCell(s,summary){
    const dates=summary.dates.map(item=>`<div class="summary-date${item.kind==='plain'?' summary-date-plain':' important-date'}${item.kind==='deadline'?' deadline-date':''}${item.kind==='assessment'?' summary-date-assessment':''}"><span class="summary-date-label">${esc(item.label)}</span><strong>${esc(item.text)}</strong></div>`).join('');
    const notes=(summary.notes??[]).map(note=>`<small class="table-summary-note">${esc(note)}</small>`).join('');
    return dates+notes+compactConflictCard(s)||'<span class="muted">—</span>';
  }
  const followupSummary=(s,r,date=r.followup)=>date?`${date}${confirmedAssessment(s,r)&&r.followupText?`；${r.followupText}`:''}`:r.followupText;
  const introduction=s=>s.source==='selected'?[s.plan?.type,s.plan?.language,s.plan?.religion==='无'?'':s.plan?.religion].filter(Boolean).join(' · '):s.highlight;
  const schoolNumber=s=>s.schoolNumber?String(s.schoolNumber).padStart(2,'0'):'待编号';
  const notChosenAfterConflict=s=>{const c=s.plan?.assessmentConflict;return Boolean(c?.decisionResolved&&c.selectedSchoolId&&c.selectedSchoolId!==s.id);};
  const isRetainedRecord=s=>isNoLongerApplying(recordFor(s))||notChosenAfterConflict(s);
  const isExamNotified=(s,r)=>r.selected&&(['获邀笔试','待笔试'].includes(r.status)||(r.status==='已笔试'&&assessmentCompleted(s)))&&!isRetainedRecord(s)&&!notAttendingAssessment(s);
  const applicationPriority=s=>isRetainedRecord(s)?3:isApplying(recordFor(s))?0:s.selected?1:2;
  function pendingOpening(s,r){
    if(APPLYING_STATUSES.has(r.status)||['暂缓报名','录取','已录取','未录取','不再申请'].includes(r.status))return '';
    const p=s.plan;
    if(p?.applicationStartSource==='official'&&r.applicationStart&&r.applicationStart>today())return '待开放 · 官方排期';
    if(r.status==='待开放'||[p?.applicationStartText,p?.deadlineText].some(text=>/^(?:待开放|暂未开放|尚未开放)(?:申请|报名)?$/.test(text??'')))return '未开放申请';
    if(r.applicationStart&&r.applicationStart>today())return '待开放 · 老师排期';
    const month=p?.applicationStartText?.match(/^(\d{1,2})月开放$/);
    if(month&&`${p.year}-${month[1].padStart(2,'0')}`>today().slice(0,7))return '待开放 · 老师排期';
    return '';
  }
  function registrationOpen(s,r){
    if(pendingOpening(s,r)||(r.deadline&&r.deadline<today()))return false;
    if(r.applicationStart&&r.deadline)return r.applicationStart<=today();
    return ['已开放，待报名','已开放报名'].includes(r.status)||['现可申','现可申请','已开放报名','全年接受申请'].includes(s.plan?.applicationStartText);
  }
  function getRows(){
    const query=$('search').value.trim().toLocaleLowerCase();
    const rows=schoolsInScope().filter(s=>{const r=recordFor(s);return (!$('region').value||s.region===$('region').value)&&(!$('tier').value||($('tier').value==='none'?!s.tier:s.tier===$('tier').value))&&(!$('status').value||r.status===$('status').value)&&(!query||[s.name,s.highlight,s.commute,s.district,s.address,s.plan?.alias,r.notes,...kindergartenFacts(s).flatMap(([label,value])=>[label,value])].join(' ').toLocaleLowerCase().includes(query));});
    const sort=$('sort').value;
    if(sort==='followup'||sort==='deadline')rows.sort((a,b)=>(recordFor(a)[sort==='followup'?'followup':'deadline']||'9999').localeCompare(recordFor(b)[sort==='followup'?'followup':'deadline']||'9999'));
    if(sort==='commute')rows.sort((a,b)=>(window.schoolTravelSortMinutes?.(a,TRAVEL_SETTINGS)??a.commuteMinutes??999)-(window.schoolTravelSortMinutes?.(b,TRAVEL_SETTINGS)??b.commuteMinutes??999));
    if(scope==='selected'&&sort==='default'){const order=['north06','north08','north04','north05','tp04','north03','tp01','north07','hk-extra01'];rows.sort((a,b)=>{const ai=order.indexOf(a.id),bi=order.indexOf(b.id);return (ai<0?999:ai)-(bi<0?999:bi);});}
    // Stable sort keeps the chosen order within each application group.
    rows.sort((a,b)=>applicationPriority(a)-applicationPriority(b));
    return rows;
  }
  function scheduleIssue(s){
    const check=scheduleCheckFor(s);if(!check||check.referenceOnly||check.status==='confirmed')return '';
    const source=check.sources?.[0];
    return `<div class="schedule-issue"><strong>${esc(check.issueLabel??(check.status==='conflict'?'日期有冲突':'未核实'))}</strong><span>${esc(check.message)}</span>${source?`<a href="${esc(source.url)}" target="_blank" rel="noopener">官方资料 ↗</a>`:''}</div>`;
  }
  function dateCell(s,r){
    const summary=tableSummaryFor(s);if(summary)return summaryDateCell(s,summary);
    const p=s.plan,pieces=[],assessmentConfirmed=confirmedAssessment(s,r);
    const hasDate=text=>/\d{1,2}\s*月|\d{4}[-/.]\d{1,2}/.test(text??'');
    if(assessmentConfirmed)pieces.push(`<div class="assessment-notice"><strong class="important-date assessment-priority">${esc(assessmentLabel(s))} ${esc(assessmentDateTime(s,r))}</strong>${assessmentConflictCard(s)}${assessmentFacts(s).map(([label,value])=>`<small class="assessment-detail"><b>${esc(label)}：</b>${esc(value)}</small>`).join('')}</div>`);
    if(!assessmentConfirmed&&p?.assessmentConflict)pieces.push(assessmentConflictCard(s));
    if(p?.resultDate)pieces.push(`<div class="assessment-notice"><strong class="important-date">${esc(p.resultLabel||(notAttendingAssessment(s)?'学校结果公布（参考）':'查笔试结果'))} ${esc(p.resultDateText||dateText(p.resultDate))}</strong>${p.resultText?`<small class="assessment-detail">${esc(p.resultText)}</small>`:''}${p.resultSource?`<small class="assessment-detail">公布安排来源：${esc(p.resultSource)}</small>`:''}${p.resultUrl?`<a class="route-link" href="${esc(p.resultUrl)}" target="_blank" rel="noopener">官网查笔试结果 ↗</a>`:''}${p.interviewNote?`<small class="assessment-detail"><b>面试跟进：</b>${esc(p.interviewNote)}</small>`:''}</div>`);
    if(r.applicationStart&&r.deadline)pieces.push(`<span class="date-main important-date ${diffDays(r.deadline)<0?'overdue':''}">申请 ${dateText(r.applicationStart)}–<strong class="deadline-date">${dateText(r.deadline)}</strong></span>`);
    else {
      if(r.applicationStart)pieces.push(`<span class="date-main important-date">申请开放 ${dateText(r.applicationStart)}</span>`);else if(p?.applicationStartText)pieces.push(`<span class="date-main${hasDate(p.applicationStartText)?' important-date':registrationOpen(s,r)?' opening-open-text':''}">${esc(p.applicationStartText==='现可申'?p.applicationStartText:`${p.year}年${p.applicationStartText}`)}</span>`);
      if(r.deadline)pieces.push(`<span class="date-main important-date deadline-date ${diffDays(r.deadline)<0?'overdue':''}">截止 ${dateText(r.deadline)}</span>`);else if(p?.deadlineText)pieces.push(`<span class="date-main${hasDate(p.deadlineText)?' important-date'+(/截止/.test(p.deadlineText)?' deadline-date':''):pendingOpening(s,r)?' opening-pending-text':''}">${esc(p.deadlineText)}</span>`);
    }
    if(!assessmentConfirmed){if(r.assessment)pieces.push(`<small class="important-date">${p?.assessmentSession||p?.assessmentConflict?.scheduleOnly?'学校笔试安排':'笔试'} ${esc(assessmentScheduleText(s,r))}</small>${assessmentFacts(s).map(([label,value])=>`<small class="assessment-detail"><b>${esc(label)}：</b>${esc(value)}</small>`).join('')}`);else if(p?.assessmentText)pieces.push(`<small${hasDate(p.assessmentText)?' class="important-date"':''}>${esc(assessmentText(p))}${/[0-9]月/.test(p.assessmentText)?' · 日期待定':''}</small>`);}
    if(p?.interviewNote&&!p?.resultDate)pieces.push(`<small class="assessment-detail"><b>面试安排：</b>${esc(p.interviewNote)}</small>`);
    if(p?.dateNote)pieces.push(`<small${hasDate(p.dateNote)?' class="important-date"':''}>${esc(p.dateNote)}</small>`);
    if(r.openDay)pieces.push(`<span class="date-main important-date">开放日 ${dateText(r.openDay)}</span>`);
    if(p?.actionText&&!r.followupText)pieces.push('<small>电话确认</small>');
    return (pieces.join('')||'<span class="muted">—</span>')+scheduleIssue(s);
  }
  function campusSummary(campus){
    return [campus.address,campus.contact,campus.fee,campus.note].filter(Boolean).join('。');
  }
  function kindergartenFacts(s){
    if(!isKindergarten(s))return [];
    const phoneUrl=s.contact?'tel:'+s.contact.replace(/[^\d+]/g,''):'';
    return [
      ['园址',s.address],['招生电话',s.contact,'',phoneUrl],
      ['招生邮箱',s.plan?.admissionEmail,'',s.plan?.admissionEmail?'mailto:'+s.plan.admissionEmail:''],
      ['收费资料',s.plan?.fee],
      ...(s.campuses??[]).map(campus=>[campus.name,campusSummary(campus)]),
    ].filter(([,value])=>value);
  }
  function kindergartenIntroduction(s){
    const details=kindergartenFacts(s).map(([label,value,,url])=>
      `<div><strong>${esc(label)}</strong> ${url?`<a href="${esc(url)}">${esc(value)}</a>`:esc(value)}</div>`).join('');
    return details?'<div class="kindergarten-info">'+details+'</div>':'';
  }
  function kindergartenTravelCell(s){
    const destinations=s.address?[{mapAddress:s.address,mapLabel:'查看园址地图'}]:(s.campuses??[]).filter(campus=>campus.mapAddress);
    const links=destinations.map(campus=>{
      const url='https://uri.amap.com/search?keyword='+encodeURIComponent(campus.mapAddress)+'&city=深圳';
      return `<a class="route-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(campus.mapLabel)}</a>`;
    }).join('');
    const timing=destinations.length?'单程时间待核对':'园区待确认';
    return `<td class="travel-cell" data-label="翰岭院出行">${links}<span class="muted">${timing}</span></td>`;
  }
  function render(){
    $('tab-mainland-count').textContent=DATA.filter(isMainland).length;
    $('tab-selected-count').textContent=DATA.filter(s=>s.selected&&!isMainland(s)).length;
    $('tab-candidate-count').textContent=DATA.filter(s=>s.source!=='selected'&&!isMainland(s)).length;
    document.querySelectorAll('.tabs [data-scope]').forEach(b=>{b.classList.toggle('active',b.dataset.scope===scope);b.setAttribute('aria-pressed',String(b.dataset.scope===scope));});
    const calendarActive=scope==='calendar';
    const kindergartenActive=scope==='kindergarten';
    $('tracker-cycle').textContent=kindergartenActive?'幼儿园入学 · 2027—2028':'小三插班 · 2026—2027';
    $('tab-kindergarten-count').textContent=KINDERGARTENS.length;
    $('school-table-panel').hidden=calendarActive;
    $('school-table-panel').classList.toggle('kindergarten-sheet',kindergartenActive);
    $('exam-calendar').hidden=!calendarActive;
    $('primary-sources').hidden=calendarActive||kindergartenActive;
    $('kindergarten-sources').hidden=!kindergartenActive;
    if(calendarActive){window.schoolCalendar?.render();return;}
    const rows=getRows();$('result-count').textContent=`显示 ${rows.length} 所学校`;$('empty-state').hidden=rows.length!==0;
    const retainedCount=DATA.filter(s=>s.selected&&!isMainland(s)&&isRetainedRecord(s)).length;
    $('retained-records-link').hidden=kindergartenActive||retainedCount===0;
    $('retained-records-link').textContent=`保留记录 ${retainedCount}所 ↓`;
    const visibleRetainedCount=rows.filter(isRetainedRecord).length;
    $('school-list').innerHTML=rows.map((s,index)=>{
      const r=recordFor(s);
      const summary=tableSummaryFor(s);
      const applying=isApplying(r);
      const opening=pendingOpening(s,r);
      const open=registrationOpen(s,r);
      const deferred=isDeferred(s,r);
      const examScheduled=isExamNotified(s,r);
      const travel=isKindergarten(s)?kindergartenTravelCell(s):window.renderSchoolTravelCells?window.renderSchoolTravelCells(s,TRAVEL_SETTINGS):'<td class="travel-cell" data-label="翰岭院出行">查询中</td>';
      const followup=summary?esc(summary.nextAction||'待安排'):r.followup?`<strong class="${diffDays(r.followup)<0?'overdue':''}">${dateText(r.followup)}</strong><span class="muted">${reminder(r.followup)}</span>${confirmedAssessment(s,r)&&r.followupText?`<span class="followup-text">${esc(r.followupText)}</span>`:''}`:r.followupText?esc(r.followupText):'<span class="muted">待安排</span>';
      const retainedHeading=scope==='selected'&&isRetainedRecord(s)&&(index===0||!isRetainedRecord(rows[index-1]))?`<tr id="retained-records" class="retained-section-row" tabindex="-1"><td colspan="8"><strong>不再推进 · 保留记录（${visibleRetainedCount}所）</strong></td></tr>`:'';
      return `${retainedHeading}<tr${examScheduled?' class="exam-scheduled-row"':opening?' class="application-pending-row"':deferred?' class="application-deferred-row"':''}>
        <td data-label="学校"><div class="school-title-row"><span class="school-number" aria-label="学校编号 ${schoolNumber(s)}">${schoolNumber(s)}</span><button class="school-name${applying?' application-active':''}${open&&!deferred?' application-open':''}${deferred?' application-deferred':''}${opening?' application-pending':''}${examScheduled?' exam-scheduled':''}" data-detail="${s.id}">${esc(s.name)}</button></div><div class="school-meta">${isRetainedRecord(s)?'<span class="retained-tag">保留记录</span>':r.selected?`<span class="selected-tag${applying?' application-active':''}">✓ ${isKindergarten(s)?'跟进中':'已选报名'}${applying&&!isKindergarten(s)?' · 申请中':''}</span>`:''}${opening?`<span class="opening-pending-tag">${esc(opening)}</span>`:open?`<span class="opening-open-tag">${deferred?'已开放 · 暂缓报名':'已开放报名'}</span>`:''}</div></td>
        <td data-label="地区"><strong>${esc(s.region||'待确认')}</strong><span class="muted">${s.net?'校网 '+esc(s.net):esc(s.district)}</span></td>
        <td data-label="梯队">${s.tier?`<span class="pill tier tier-${s.tier.slice(-1)}">${esc(s.tier)}</span>`:'<span class="muted">—</span>'}</td>
        <td data-label="学校介绍" class="school-intro">${esc(introduction(s))||'<span class="muted">—</span>'}${kindergartenIntroduction(s)}</td>
        <td data-label="重要日期" class="source-date${summary?' source-date-compact':''}">${dateCell(s,r)}</td>
        <td data-label="报名进度 / 下次跟进" class="progress-cell${summary?' progress-compact':''}"><span class="status-pill" data-status="${esc(r.status)}">${esc(r.status)}</span>${summary?.statusNote?`<small class="status-confirmation">${esc(summary.statusNote)}</small>`:''}${r.submission?`<p class="teacher-update"><span class="important-date">递交日期 ${dateText(r.submission)}</span></p>`:''}${!summary&&r.teacherNote?`<p class="teacher-update">${esc(r.teacherNote)}</p>`:''}${!summary&&r.officialNote?`<p class="teacher-update">${esc(r.officialNote)}</p>`:''}<div class="followup"><small>${summary?'下一步':'下次跟进'}</small>${followup}</div><button type="button" class="summary-details-button" data-detail="${s.id}" aria-label="查看${esc(s.name)}详情">详情</button>${(!summary||isKindergarten(s))&&r.applicationUrl?`<a href="${esc(r.applicationUrl)}" class="route-link" target="_blank" rel="noopener">官方报名 ↗</a>`:''}${!summary&&r.website?`<a href="${esc(r.website)}" class="route-link" target="_blank" rel="noopener">官网 ↗</a>`:''}</td>
        <td data-label="老师路程（原文）" class="teacher-route">${esc(s.commute)||'<span class="muted">—</span>'}</td>
        ${travel}
      </tr>`;
    }).join('');
    if(kindergartenActive)$('travel-settings').hidden=true;
    else window.renderTravelSettings?.(TRAVEL_SETTINGS);
  }
  function openDetail(id){
    const s=DATA.find(s=>s.id===id)??KINDERGARTENS.find(s=>s.id===id);if(!s)return;const r=recordFor(s),p=s.plan;
    $('detail-title').textContent=s.name;$('detail-subtitle').textContent=['学校编号 '+schoolNumber(s),s.region,s.net?'校网 '+s.net:'',s.tier].filter(Boolean).join(' · ');
    $('detail-title').classList.toggle('application-active',isApplying(r));
    const opening=pendingOpening(s,r);
    $('detail-title').classList.toggle('application-pending',Boolean(opening));
    const open=registrationOpen(s,r);
    const deferred=isDeferred(s,r);
    $('detail-title').classList.toggle('application-open',open&&!deferred);
    $('detail-title').classList.toggle('application-deferred',deferred);
    const examScheduled=isExamNotified(s,r);
    $('detail-title').classList.toggle('exam-scheduled',examScheduled);
    $('detail-dialog').classList.toggle('exam-scheduled',examScheduled);
    const dateClass=text=>/\d{1,2}\s*月|\d{4}[-/.]\d{1,2}/.test(text??'')?'important-date':'';
    const assessmentConfirmed=confirmedAssessment(s,r);
    const examFacts=assessmentConfirmed?[[assessmentCompleted(s)?'原笔试安排（已完成）':notAttendingAssessment(s)?'原笔试安排（本次不参加）':'笔试时间',assessmentDateTime(s,r),'important-date assessment-priority'],...(assessmentCompleted(s)?[['完成确认',`已笔试（${p.assessmentCompletionSource||'家长确认'}）`],['确认收到日期',dateText(p.assessmentCompletionConfirmedOn)],['实际考试日期',p.actualAssessmentDate?dateText(p.actualAssessmentDate):'未另行提供；上列为原通知安排']]:[]),...assessmentFacts(s)]:[];
    const resultFacts=p?.resultDate?[[p.resultLabel||(notAttendingAssessment(s)?'学校结果公布（参考）':'查笔试结果'),p.resultDateText||dateText(p.resultDate),'important-date'],...(p.resultText?[['结果说明',p.resultText]]:[]),...(p.resultSource?[['公布安排来源',p.resultSource]]:[]),...(p.resultUrl?[['结果查询官网','官网查笔试结果 ↗','',p.resultUrl]]:[]),...(p.interviewNote?[['面试跟进',p.interviewNote]]:[])]:[];
    const dates=[...(r.applicationStart?[['申请开放',dateText(r.applicationStart),'important-date']]:p?.applicationStartText?[['申请开放',p.applicationStartText==='现可申'?p.applicationStartText:`${p.year}年${p.applicationStartText}`,dateClass(p.applicationStartText)]]:[]),...(r.deadline?[['申请截止',dateText(r.deadline),'important-date deadline-date']]:p?.deadlineText?[['申请时间',p.deadlineText,dateClass(p.deadlineText)+((dateClass(p.deadlineText)&&/截止/.test(p.deadlineText))?' deadline-date':'')]]:[]),...(!assessmentConfirmed?(r.assessment?[[p?.assessmentSession||p?.assessmentConflict?.scheduleOnly?'学校笔试安排':'笔试日期',assessmentScheduleText(s,r),examScheduled?'important-date exam-schedule-date':'important-date'],...assessmentFacts(s)]:p?.assessmentText?[['笔试/评估安排',assessmentText(p)+(/[0-9]月/.test(p.assessmentText)?'，具体日期待确认':''),dateClass(p.assessmentText)+(examScheduled?' exam-schedule-date':'')]]:[]):[]),...(r.openDay?[['开放日',dateText(r.openDay),'important-date']]:[])];
    const facts=[...examFacts,...resultFacts,...(p?.interviewNote&&!p?.resultDate?[['面试安排',p.interviewNote]]:[]),['学校介绍',introduction(s)||'—'],
      ...kindergartenFacts(s),
      ...(p?.requiredMaterials?[['校方要求上传',p.requiredMaterials]]:[]),
      ...(p?.optionalMaterials?[['如有可附',p.optionalMaterials]]:[]),...(s.commute?[['老师路程（原文）',s.commute]]:[]),['报名进度',r.status],...(isRetainedRecord(s)?[['选校状态','否（保留记录）']]:[]),...(r.submission?[['递交日期',dateText(r.submission),'important-date']]:[]),...(opening?[['申请开放状态',opening,'opening-pending-text']]:open?[['申请开放状态',deferred?'已开放报名 · 暂缓报名':'已开放报名',deferred?'opening-open-text opening-deferred-text':'opening-open-text']]:[]),...dates,...(p?.dateNote?[['日期说明',p.dateNote,dateClass(p.dateNote)]]:[]),...(r.teacherNote?[['告知说明',r.teacherNote]]:[]),...(r.officialNote?[['官方说明',r.officialNote]]:[]),...(r.followup||r.followupText?[['下次跟进',followupSummary(s,r,dateText(r.followup))]]:[]),...(r.notes?[['更新记录',r.notes],...(p?.updateReceivedAt?[['资料收到日期',dateText(p.updateReceivedAt)]]:[])]:[]),...(p?[['办学信息',[p.type,p.gender,p.language,p.religion==='无'?'':p.religion].filter(Boolean).join(' · ')],...(p.alias?[['其他名称',p.alias]]:[])]:[]),...(r.contact&&!isKindergarten(s)?[['学校电话',r.contact]]:[])];
    const check=scheduleCheckFor(s);
    const checked=check?`<div class="schedule-check ${check.referenceOnly||check.status==='confirmed'?'':'schedule-issue'}"><strong>${check.referenceOnly?'此前官网核查':'日期核查'} · ${esc(check.checkedAt??window.SCHEDULE_CHECK_DATA.checkedAt)}</strong>${check.referenceOnly&&check.referenceReason?`<p>${esc(check.referenceReason)}</p>`:''}<p>${esc(check.details??check.message)}</p>${(check.sources??[]).map(source=>`<a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.title)} ↗</a>`).join('')}</div>`:'';
    $('detail-facts').innerHTML=facts.map(([label,value,highlight,url],i)=>`${i===(examFacts.length?1:0)?assessmentConflictCard(s):''}<p><strong>${esc(label)}</strong>${url?`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(value)}</a>`:`<span${highlight?` class="${highlight}"`:''}>${esc(value)}</span>`}</p>`).join('')+(r.applicationUrl?`<p><strong>报名入口</strong><a href="${esc(r.applicationUrl)}" target="_blank" rel="noopener">官方报名 ↗</a></p>`:'')+checked+(!isKindergarten(s)&&window.renderSchoolTravel?`<p><strong>翰岭院出发</strong><span>${window.renderSchoolTravel(s,TRAVEL_SETTINGS)}</span></p>`:'');
    $('detail-dialog').showModal();
  }
  function openRetainedRecords(){
    scope='selected';
    for(const id of ['search','region','tier','status'])$(id).value='';
    render();
    requestAnimationFrame(()=>{const target=$('retained-records');if(target){target.scrollIntoView({block:'start'});target.focus({preventScroll:true});}});
  }
  function switchScope(nextScope){
    if((scope==='kindergarten')!==(nextScope==='kindergarten')){
      for(const id of ['search','region','tier','status'])$(id).value='';
      $('sort').value='default';
    }
    scope=nextScope;
    if($('region').value&&!schoolsInScope().some(s=>s.region===$('region').value))$('region').value='';
    render();
    document.querySelector('.table-wrap').scrollLeft=0;
  }
  for(const status of STATUSES){const option=document.createElement('option');option.textContent=status;$('status').append(option);}
  document.addEventListener('click',event=>{
    const retainedLink=event.target.closest('#retained-records-link');
    if(retainedLink){event.preventDefault();history.replaceState(null,'','#retained-records');openRetainedRecords();return;}
    const detail=event.target.closest('[data-detail]');if(detail)openDetail(detail.dataset.detail);
    const group=event.target.closest('.tabs [data-scope]');
    if(group){
      const nextScope=group.dataset.scope;
      if(nextScope==='calendar'||nextScope==='kindergarten')history.replaceState(null,'','#'+nextScope);
      else if(['#calendar','#kindergarten'].includes(location.hash)||(nextScope!=='selected'&&location.hash==='#retained-records'))history.replaceState(null,'',location.pathname+location.search);
      switchScope(nextScope);
    }
    const close=event.target.closest('[data-close]');if(close)$(close.dataset.close).close();
  });
  for(const id of ['search','region','tier','status','sort'])$(id).addEventListener(id==='search'?'input':'change',render);
  $('clear-filters').addEventListener('click',()=>{for(const id of ['search','region','tier','status'])$(id).value='';render();});
  function download(name,text,type){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
  const csvValue=value=>'"'+String(value??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';
  $('csv-button').addEventListener('click',()=>{
    const head=['学校编号','学校','地区','梯队','校网','学校介绍','老师路程（原文）','已选报名','报名进度','递交日期','报名开放状态','申请开放日期','申请开放安排','申请截止','笔试/面试日期','考试时间','考试时段','考试科目','备考要点','考试时长','携带物品','考试地点','考试安排来源','笔试/评估安排','结果公布／通知日期','笔试结果说明','结果公布安排来源','笔试结果网址','面试跟进','开放日日期','下次跟进','联系电话','官网','备注','日期核查','告知安排','资料收到日期','日期说明','官方说明','官方报名入口'];
    const kindergartenExport=scope==='kindergarten';
    const csvSchools=[...(kindergartenExport?KINDERGARTENS:DATA)].sort((a,b)=>applicationPriority(a)-applicationPriority(b));
    const rows=csvSchools.map(s=>{const r=recordFor(s),check=scheduleCheckFor(s);return [schoolNumber(s),s.name,s.region,s.tier,s.net,introduction(s),s.commute,isRetainedRecord(s)?'否（保留记录）':r.selected?'是':'否',r.status,r.submission,registrationOpen(s,r)?'已开放报名':pendingOpening(s,r)||'待确认',r.applicationStart,s.plan?.applicationStartText??'',r.deadline,r.assessment||s.plan?.interviewDate||'',s.plan?.assessmentTime??'',s.plan?.assessmentSession??'',s.plan?.assessmentSubjects??'',s.plan?.assessmentPreparationNote??'',s.plan?.assessmentDuration??'',s.plan?.assessmentItems??'',s.plan?.assessmentLocation??'',s.plan?.assessmentSource??'',assessmentText(s.plan),s.plan?.resultDateText||s.plan?.resultDate||'',s.plan?.resultText??'',s.plan?.resultSource??'',s.plan?.resultUrl??'',s.plan?.interviewNote??'',r.openDay,followupSummary(s,r),r.contact,r.website,r.notes,check?.referenceOnly?[check.referenceReason,check.message].filter(Boolean).join('；'):check?.message??'',r.teacherNote,s.plan?.updateReceivedAt??'',s.plan?.dateNote??'',r.officialNote,r.applicationUrl];});
    head.push('笔试完成确认','完成确认收到日期','实际笔试日期');
    rows.forEach((row,i)=>{const p=csvSchools[i].plan;row.push(p?.assessmentCompleted?'已笔试（家长确认）':'',p?.assessmentCompletionConfirmedOn??'',p?.actualAssessmentDate??'');});
    head.push('考试冲突','冲突处理状态','改期情况','冲突说明来源','考试选择','选择确认来源','选择收到日期');
    rows.forEach((row,i)=>{const c=csvSchools[i].plan?.assessmentConflict;row.push(assessmentConflictSummary(csvSchools[i]),c?.decisionStatus??'',conflictReschedule(c),c?.source??'',c?.decisionResolved&&c.selectedSchoolId?conflictChoiceName(c):'',c?.decisionSource??'',c?.decisionReceivedOn??'');});
    if(kindergartenExport){
      head.push('园址','招生邮箱','收费资料','备选园区','校方要求上传','如有可附');
      rows.forEach((row,i)=>{
        const school=csvSchools[i];
        const campuses=(school.campuses??[]).map(campus=>campus.name+' '+campusSummary(campus)).join(' | ');
        row.push(school.address??'',school.plan?.admissionEmail??'',school.plan?.fee??'',campuses,school.plan?.requiredMaterials??'',school.plan?.optionalMaterials??'');
      });
    } else if(window.schoolTravelCSV){head.push(...window.schoolTravelCSV.headers);rows.forEach((row,i)=>row.push(...window.schoolTravelCSV.values(csvSchools[i],TRAVEL_SETTINGS)));}
    download(`${kindergartenExport?'幼儿园跟踪表':'学校跟踪表'}-${today()}.csv`,'\uFEFF'+[head,...rows].map(row=>row.map(csvValue).join(',')).join('\r\n'),'text/csv;charset=utf-8');
  });
  $('print-button').addEventListener('click',()=>window.print());
  window.schoolNotebook={render,hasExamNotice(school){return isExamNotified(school,recordFor(school));},getTravelSettings(){return {...TRAVEL_SETTINGS};}};
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#retained-records')openRetainedRecords();
    else if(['#calendar','#kindergarten'].includes(location.hash)||scope==='kindergarten')switchScope(linkedScope());
  });
  render();
  if(location.hash==='#retained-records')openRetainedRecords();
})();
