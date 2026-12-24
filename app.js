const COLORS = [
  {
    "color_no": 1,
    "hex": "#FFDF00"
  },
  {
    "color_no": 2,
    "hex": "#F04F4C"
  },
  {
    "color_no": 3,
    "hex": "#FA8060"
  },
  {
    "color_no": 4,
    "hex": "#F69731"
  },
  {
    "color_no": 5,
    "hex": "#90BD31"
  },
  {
    "color_no": 6,
    "hex": "#49A365"
  },
  {
    "color_no": 7,
    "hex": "#23A798"
  },
  {
    "color_no": 8,
    "hex": "#27A7B5"
  },
  {
    "color_no": 9,
    "hex": "#439ED6"
  },
  {
    "color_no": 10,
    "hex": "#4569A4"
  },
  {
    "color_no": 11,
    "hex": "#745EAA"
  },
  {
    "color_no": 12,
    "hex": "#9159B7"
  },
  {
    "color_no": 13,
    "hex": "#D25599"
  },
  {
    "color_no": 14,
    "hex": "#D94669"
  },
  {
    "color_no": 15,
    "hex": "#FFF18F"
  },
  {
    "color_no": 16,
    "hex": "#F09896"
  },
  {
    "color_no": 17,
    "hex": "#F09E8C"
  },
  {
    "color_no": 18,
    "hex": "#ECB477"
  },
  {
    "color_no": 19,
    "hex": "#B1C46E"
  },
  {
    "color_no": 20,
    "hex": "#80CE92"
  },
  {
    "color_no": 21,
    "hex": "#8CCAC3"
  },
  {
    "color_no": 22,
    "hex": "#96C7CF"
  },
  {
    "color_no": 23,
    "hex": "#80B8DC"
  },
  {
    "color_no": 24,
    "hex": "#87A4D3"
  },
  {
    "color_no": 25,
    "hex": "#AC9DDB"
  },
  {
    "color_no": 26,
    "hex": "#B984CC"
  },
  {
    "color_no": 27,
    "hex": "#E581B7"
  },
  {
    "color_no": 28,
    "hex": "#EB9DB1"
  },
  {
    "color_no": 29,
    "hex": "#F9F5D2"
  },
  {
    "color_no": 30,
    "hex": "#FBDBDA"
  },
  {
    "color_no": 31,
    "hex": "#FCD7CD"
  },
  {
    "color_no": 32,
    "hex": "#F2D9BB"
  },
  {
    "color_no": 33,
    "hex": "#E8F4BA"
  },
  {
    "color_no": 34,
    "hex": "#BDECC8"
  },
  {
    "color_no": 35,
    "hex": "#CFF0F3"
  },
  {
    "color_no": 36,
    "hex": "#C6EEF5"
  },
  {
    "color_no": 37,
    "hex": "#C8E5F7"
  },
  {
    "color_no": 38,
    "hex": "#CDDCF2"
  },
  {
    "color_no": 39,
    "hex": "#DEDAF5"
  },
  {
    "color_no": 40,
    "hex": "#E3D1EE"
  },
  {
    "color_no": 41,
    "hex": "#F7D4E7"
  },
  {
    "color_no": 42,
    "hex": "#FAE0E7"
  },
  {
    "color_no": 43,
    "hex": "#FFFFFF"
  },
  {
    "color_no": 44,
    "hex": "#C4C4C4"
  },
  {
    "color_no": 45,
    "hex": "#1B1B1B"
  }
];
const cfg = window.COLOR_ROOM_CONFIG || {};
const configured = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT") && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR-SUPABASE");
const db = configured ? window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY) : null;
let slots = COLORS.map(c=>({...c,nickname:null}));
let pending = null;
let showEmptyOnly = false;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function status(msg){$('status').textContent=msg}
function render(){
 const nick=$('nickname').value.trim();
 const used=slots.filter(s=>s.nickname).length;
 $('count').textContent=`${used} / 45 선택`;
 $('progressFill').style.width=`${used/45*100}%`;
 const visibleSlots = showEmptyOnly ? slots.filter(s=>!s.nickname) : slots;
 $('palette').innerHTML=visibleSlots.map(s=>`<button class="swatch ${s.nickname?'taken':''}" data-no="${s.color_no}" ${s.nickname?'disabled':''} aria-label="컬러 ${s.color_no} ${s.hex} ${s.nickname||'선택 가능'}"><div class="dot" style="background:${s.hex};color:${['#FFFFFF','#F9F5D2','#FBDBDA','#FCD7CD','#F2D9BB','#E8F4BA','#CFF0F3','#C6EEF5','#C8E5F7','#CDDCF2','#DEDAF5','#E3D1EE','#F7D4E7','#FAE0E7'].includes(s.hex)?'#554b4f':'#fff'}">${s.nickname?esc(s.nickname):s.color_no}</div><div class="num">${s.nickname?'선택 완료':`NO. ${s.color_no}`}</div></button>`).join('') || '<p class="empty-palette">현재 선택できる 빈 색상이 없어요.</p>';
 $('emptyOnlyToggle').textContent=showEmptyOnly?'전체 색상 보기':'빈 색만 모아보기';
 $('emptyOnlyToggle').setAttribute('aria-pressed',String(showEmptyOnly));
 $('paletteViewLabel').textContent=showEmptyOnly?`빈 색상 ${visibleSlots.length}개`:'전체 색상 보기';
 $('members').innerHTML=slots.filter(s=>s.nickname && s.nickname.toLowerCase().includes($('search').value.trim().toLowerCase())).map(s=>`<li><span class="mini-dot" style="background:${s.hex}"></span><span>${esc(s.nickname)}</span></li>`).join('') || '<li class="empty">아직 선택한 사람이 없어요.</li>';
 const mine=slots.find(s=>s.nickname===nick);
 $('myChoice').innerHTML=mine?`<span class="mini-dot" style="background:${mine.hex}"></span><span><b>${esc(mine.nickname)}</b> · NO.${mine.color_no} · ${mine.hex}</span>`:'닉네임을 입력하고 색상을 선택해 주세요.';
}
async function load(){
 if(!db){status('미리보기 모드 · Supabase 설정 후 공용으로 사용할 수 있어요.');render();return}
 const {data,error}=await db.from('color_slots').select('color_no,hex,nickname').order('color_no');
 if(error){status('연결 오류: '+error.message);return}
 slots=data;status('공용 컬러룸 연결됨 · 실시간 동기화 사용 중');render();if(adminUnlocked)renderAdminSlots();
}
function openChoice(no){
 const nick=$('nickname').value.trim();
 if(!nick){status('먼저 오픈채팅 닉네임을 입력해 주세요.');$('nickname').focus();return}
 if(nick.length>20){status('닉네임은 20자 이내로 입력해 주세요.');return}
 if(slots.some(s=>s.nickname===nick)){status('이미 색상을 선택한 닉네임이에요.');return}
 const s=slots.find(x=>x.color_no===no);if(!s||s.nickname)return;
 pending=no;$('preview').style.background=s.hex;$('modalText').textContent=`NO.${no} · ${s.hex} · 닉네임: ${nick}`;$('modal').classList.remove('hidden');
}
async function claim(){
 if(pending===null)return;
 const no=pending,nick=$('nickname').value.trim();$('confirm').disabled=true;
 if(!db){status('미리보기에서는 등록할 수 없어요. Supabase를 연결해 주세요.');$('confirm').disabled=false;return}
 const {data,error}=await db.rpc('claim_color',{p_color_no:no,p_nickname:nick});
 $('confirm').disabled=false;
 if(error){status(error.message);return}
 if(!data?.ok){status(data?.message||'선택할 수 없어요.');await load();return}
 $('modal').classList.add('hidden');pending=null;status('색상을 등록했어요!');await load();
}
$('palette').addEventListener('click',e=>{const b=e.target.closest('button[data-no]');if(b)openChoice(Number(b.dataset.no))});
$('confirm').addEventListener('click',claim);
$('closeModal').addEventListener('click',()=>{$('modal').classList.add('hidden');pending=null});
$('refresh').addEventListener('click',load);
$('emptyOnlyToggle').addEventListener('click',()=>{showEmptyOnly=!showEmptyOnly;render();});
$('search').addEventListener('input',render);
$('nickname').addEventListener('input',render);
if(db){
 db.channel('color-room-live').on('postgres_changes',{event:'*',schema:'public',table:'color_slots'},load).subscribe();
}
load();

// 관리자 기능: 서버(Supabase RPC)에서 닉네임과 PIN을 함께 검증합니다.
let adminUnlocked = false;
function renderAdminSlots(){
 const host=$('adminSlots');
 if(!host)return;
 const occupied=slots.filter(s=>s.nickname);
 host.innerHTML=occupied.map(s=>`<div class="admin-slot"><span class="mini-dot" style="background:${s.hex}"></span><span>NO.${s.color_no} · ${esc(s.nickname)}</span><button type="button" data-release="${s.color_no}">색상 해제</button></div>`).join('') || '<p class="hint">현재 선택된 색상이 없어요.</p>';
}
function lockAdmin(message='관리자 기능이 잠겼어요.'){
 adminUnlocked=false;
 $('adminTools').classList.add('hidden');
 $('adminStatus').textContent=message;
}
async function authenticateAdmin(){
 if(!db){$('adminStatus').textContent='Supabase 연결 후 사용할 수 있어요.';return}
 const nickname=$('nickname').value.trim();
 const pin=$('adminPin').value;
 if(!nickname){$('adminStatus').textContent='위쪽 닉네임 칸에 등록된 관리자 닉네임을 입력해 주세요.';return}
 if(!pin){$('adminStatus').textContent='관리자 PIN을 입력해 주세요.';return}
 $('adminAuth').disabled=true;
 const {data,error}=await db.rpc('color_admin_auth',{p_admin_nickname:nickname,p_pin:pin});
 $('adminAuth').disabled=false;
 if(error||!data?.ok){lockAdmin(error?.message||data?.message||'관리자 인증에 실패했어요.');return}
 adminUnlocked=true;
 $('adminTools').classList.remove('hidden');
 $('ownerNick').value=data.owner_nickname||'';
 $('deputyNick').value=data.deputy_nickname||'';
 $('adminStatus').textContent='관리자 인증 완료 · 색상 해제 및 닉네임 설정 가능';
 renderAdminSlots();
}
async function saveAdminNames(){
 if(!adminUnlocked)return;
 const {data,error}=await db.rpc('color_admin_update_names',{p_admin_nickname:$('nickname').value.trim(),p_pin:$('adminPin').value,p_owner_nickname:$('ownerNick').value.trim(),p_deputy_nickname:$('deputyNick').value.trim()});
 if(error||!data?.ok){$('adminStatus').textContent=error?.message||data?.message||'저장하지 못했어요.';return}
 $('adminStatus').textContent='방장·부방장 닉네임을 저장했어요.';
}
async function releaseAdminSlot(no){
 if(!adminUnlocked)return;
 const slot=slots.find(s=>s.color_no===no);
 if(!slot?.nickname)return;
 if(!confirm(`NO.${no} · ${slot.nickname}의 색상 선택을 해제할까요?`))return;
 const {data,error}=await db.rpc('color_admin_release',{p_admin_nickname:$('nickname').value.trim(),p_pin:$('adminPin').value,p_color_no:no});
 if(error||!data?.ok){$('adminStatus').textContent=error?.message||data?.message||'해제하지 못했어요.';return}
 $('adminStatus').textContent=`NO.${no} 색상 선택을 해제했어요.`;
 await load();
}
$('adminAuth').addEventListener('click',authenticateAdmin);
$('adminLogout').addEventListener('click',()=>lockAdmin());
$('saveAdmins').addEventListener('click',saveAdminNames);
$('adminSlots').addEventListener('click',e=>{const b=e.target.closest('button[data-release]');if(b)releaseAdminSlot(Number(b.dataset.release));});
$('nickname').addEventListener('input',()=>lockAdmin('닉네임이 바뀌었어요. 다시 인증해 주세요.'));
