// ============================================================================
// Simple Bag POS v2.0 — Owner & Cashier User Guide Book + Renewal Contact
// ============================================================================

export const SUPPORT_INFO = {
  brand: 'Simple Bag POS',
  phoneDisplay: '09 453735198',
  phoneRaw: '09453735198',
  telUrl: 'tel:09453735198',
  viberUrl: 'viber://chat?number=%2B959453735198',
  telegramUrl: 'https://t.me/simolepos',
  telegramLabel: 'https://t.me/simolepos',
  renewalNote: 'သက်တမ်းတိုးလိုပါက (သို့မဟုတ်) အကူအညီ လိုအပ်ပါက ဆိုင်အမည်နှင့် အသုံးပြုထားသော Gmail ကို ဖုန်း / Viber မှတစ်ဆင့် ပို့ပေးပါခင်ဗျာ။'
};

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderContactCardHTML(extraTitle = '📞 သက်တမ်းတိုးရန်နှင့် အကူအညီ ဆက်သွယ်ရန်') {
  return `
    <div class="contact-card">
      <div style="font-size:14.5px; font-weight:800; color:#4a044e; margin-bottom:6px;">${esc(extraTitle)}</div>
      <div class="contact-row">
        <span>☎️ ဖုန်း / Viber</span>
        <strong style="font-size:14.5px; color:#0f172a;">${esc(SUPPORT_INFO.phoneDisplay)}</strong>
      </div>
      <div class="contact-row">
        <span>✈️ Telegram Channel</span>
        <strong style="font-size:12.5px; color:#0369a1; word-break:break-all;">${esc(SUPPORT_INFO.telegramLabel)}</strong>
      </div>
      <div style="font-size:12px; color:#475569; margin-top:8px; line-height:1.6;">
        ${esc(SUPPORT_INFO.renewalNote)}
      </div>
      <div class="contact-actions">
        <a href="${SUPPORT_INFO.telUrl}" class="btn btn-sm btn-primary" style="text-decoration:none;">📞 ဖုန်းခေါ်မည်</a>
        <a href="${SUPPORT_INFO.viberUrl}" class="btn btn-sm btn-blue" style="text-decoration:none;">💬 Viber ပို့မည်</a>
        <a href="${SUPPORT_INFO.telegramUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-gold" style="text-decoration:none;">✈️ Telegram</a>
        <button type="button" class="btn btn-sm btn-outline" data-copy-phone="${esc(SUPPORT_INFO.phoneRaw)}">📋 နံပါတ် Copy ကူး</button>
      </div>
    </div>
  `;
}

const GUIDE_CHAPTERS = [
  {
    id: 'ch1',
    title: '၁။ စတင်အသုံးပြုနည်း (Login, Owner/Cashier & Phone/Tablet Mode)',
    keywords: 'login google owner cashier phone tablet mode password',
    steps: [
      'App ကို ဖွင့်ပြီး <b>Google Account ဖြင့် ဝင်ရောက်မည်</b> ခလုတ်ကို နှိပ်၍ ဆိုင်ပိုင်ရှင် Gmail ဖြင့် ဝင်ရောက်ပါ။ (အင်တာနက်မရှိချိန် Email ဖြင့် ဝင်ပြီး Offline ဆက်သုံးနိုင်ပါသည်)',
      '<b>Owner Mode</b> တွင် အရင်းဈေး၊ အသားတင်အမြတ်၊ ဆိုင်ခွဲပေါင်းချုပ်၊ Excel ထုတ်ခြင်းနှင့် Password ပြောင်းခြင်း အားလုံးကို စီမံနိုင်ပါသည်။',
      '<b>Cashier Mode</b> သို့ ပြောင်းလိုက်ပါက အရင်းဈေးနှင့် အမြတ်များကို ဖျောက်ထားပေးပြီး စာရင်းပြင်/ဖျက်တိုင်း Owner Password ထည့်မှသာ ခွင့်ပြုပါသည်။',
      'အပေါ်ဘားရှိ <b>📱 Phone Mode / 📟 Tablet Mode</b> ခလုတ်ဖြင့် ဖုန်း (သို့မဟုတ်) Tablet မျက်နှာပြင်နှင့် အကိုက်ညီဆုံး ပုံစံကို တစ်ချက်နှိပ် ပြောင်းနိုင်ပါသည်။'
    ],
    tip: 'မူလ Owner Password မှာ <b>1234</b> ဖြစ်ပါသည်။ ဆိုင်စသုံးချိန်တွင် <b>⚙️ ဆိုင်ခွဲ &amp; Password</b> Tab မှ မိမိစိတ်ကြိုက် စကားဝှက်အသစ် (အနည်းဆုံး ၄ လုံး) သို့ ပြောင်းထားပါ။'
  },
  {
    id: 'ch2',
    title: '၂။ POS အရောင်းဖွင့်နည်း (Hold Order၊ လျှော့ဈေးနှင့် မှတ်ချက်)',
    keywords: 'pos sale cart discount cash credit kbzpay hold order warranty gift',
    steps: [
      '<b>🧾 POS အရောင်း</b> Tab တွင် အိတ်ကတ်ပြားလေးကို နှိပ်၍ (သို့မဟုတ် Barcode Scan ဖတ်၍) ခြင်းတောင်းထဲ ထည့်ပါ။',
      'လက်ကား/အရေအတွက်များများ ရောင်းလိုပါက <b>+</b> ခလုတ်ကို အကြိမ်ကြိမ် နှိပ်စရာမလိုဘဲ အလယ်ရှိ <b>ဂဏန်းခလုတ်</b> ကို နှိပ်၍ တိုက်ရိုက် ရိုက်ထည့်နိုင်ပါသည်။',
      'ငွေပေးချေမှု (Cash / KBZPay / Credit)၊ လျှော့ဈေး (Discount)၊ ဝယ်သူပေးငွေနှင့် ဘောင်ချာမှတ်ချက် (ဥပမာ - Dust Bag ထည့်ပြီး၊ လက်ဆောင်ထုပ်ပြီး၊ Warranty ၆ လ) ရိုက်ထည့်နိုင်ပါသည်။',
      'ဝယ်သူ နောက်ထပ်အိတ် ရွေးနေချိန်တွင် <b>⏸️ ခဏဆိုင်းမည်</b> နှိပ်ထားပြီး နောက်ဝယ်သူကို အရင်ရောင်းနိုင်ပါသည်။',
      '<b>✅ အရောင်းအတည်ပြုမည် &amp; ဘောင်ချာထုတ်မည်</b> နှိပ်သည်နှင့် အင်တာနက်မရှိလည်း ချက်ချင်း စာရင်းသွင်းပြီး ဘောင်ချာပွင့်လာပါမည်။'
    ],
    tip: '<b>Credit (အကြွေး)</b> ဖြင့် ရောင်းချလိုက်ပါက <b>ဝယ်သူအမည်</b> ကို တိတိကျကျ ရိုက်ထည့်ပေးပါ။ အကြွေးစာရင်းထဲ အလိုအလျောက် ဝင်သွားပါမည်။'
  },
  {
    id: 'ch3',
    title: '၃။ ပြင်ပ Barcode Scanner ချိတ်ဆက်နည်း (USB / 2.4GHz / Bluetooth)',
    keywords: 'barcode scanner bluetooth usb otg 2.4ghz xprinter sunmi zebra honeywell netum syble keyboard',
    steps: [
      '<b>Wired USB Scanner:</b> ဖုန်း/Tablet တွင် OTG ကြိုး/ခေါင်းခံ ချိတ်ပြီး Scanner USB ကို ထိုးလိုက်ရုံဖြင့် အသုံးပြုနိုင်ပါသည်။',
      '<b>2.4GHz Wireless Scanner:</b> Scanner ပါလာသော USB Dongle လေးကို OTG မှတစ်ဆင့် ထိုးပါ။',
      '<b>Bluetooth Scanner:</b> ဖုန်း <b>Settings → Bluetooth</b> တွင် Scanner ကို Pair ချိတ်ဆက်ပါ (HID Mode ထားရပါမည်)။',
      'ချိတ်ဆက်ပြီးပါက <b>POS အရောင်း</b> စာမျက်နှာပေါ်တွင် Search Box ကို နှိပ်ထားစရာမလိုဘဲ အိတ် Hang-Tag Barcode ကို တိုက်ရိုက် <b>"တီ"</b> ခနဲ ဖတ်ရုံဖြင့် ခြင်းတောင်းထဲ ဝင်သွားပါမည်။',
      'အဆင်မပြေပါက <b>⚙️ Scanner စမ်းသပ်</b> ခလုတ်ကို နှိပ်၍ အမြန်နှုန်း (`Auto` / `Fast` / `Slow BT`) နှင့် အသံ/တုန်ခါမှုကို စမ်းသပ်ချိန်ညှိနိုင်ပါသည်။'
    ],
    tip: 'Scanner ချိတ်ထားချိန် <b>ဖုန်း Keyboard ပျောက်သွားပါက:</b> ဖုန်း <b>Settings → System / Languages &amp; Input → Physical Keyboard → Show on-screen keyboard</b> ကို <b>ON</b> ဖွင့်ပါ။ ဘာသာစကားကို <b>English (US)</b> ထားပါ။'
  },
  {
    id: 'ch4',
    title: '၄။ ဖုန်း / Tablet ကင်မရာဖြင့် Barcode Scan ဖတ်နည်း',
    keywords: 'camera scan flashlight torch gallery photo continuous mode',
    steps: [
      '<b>POS အရောင်း</b> (သို့) <b>အိတ်စာရင်း &amp; အဝင်</b> Tab ရှိ <b>📷 Scan</b> ခလုတ်ကို နှိပ်ပါ။',
      'ပထမဆုံးအကြိမ် ဖွင့်ချိန်တွင် <b>Camera Permission → Allow</b> ကို နှိပ်ပေးပါ။',
      '<b>🔁 ဆက်တိုက် Scan: ON</b> ထားပါက ကင်မရာ မပိတ်ဘဲ အိတ်/ပစ္စည်းများစွာ ဆက်တိုက် ဖတ်ထည့်နိုင်ပါသည်။',
      'မှောင်နေပါက <b>🔦 မီးဖွင့်</b> ခလုတ်ကို သုံးနိုင်ပြီး ဓာတ်ပုံ/Viber ပုံမှ ဖတ်လိုပါက <b>🖼️ ပုံမှ Scan ဖတ်</b> ခလုတ်ကို နှိပ်နိုင်ပါသည်။'
    ],
    tip: 'UPC-A (၁၂ လုံး) နှင့် EAN-13 (ရှေ့သုညပါ ၁၃ လုံး) တို့ကို စနစ်က အလိုအလျောက် ကိုက်ညီစစ်ဆေးပေးသောကြောင့် နိုင်ငံခြားတင်သွင်း အိတ်တံဆိပ်များလည်း ဖတ်နိုင်ပါသည်။'
  },
  {
    id: 'ch5',
    title: '၅။ ကိုယ်ပိုင် အိတ် Hang-Tag စတစ်ကာ ထုတ်နည်း &amp; Price Check Mode',
    keywords: 'label tag sticker print hang-tag ean13 code128 generate price check ဈေးစစ်',
    steps: [
      'မူရင်း Barcode မပါသော ပြည်တွင်းလက်မှုအိတ်များ (ရှမ်း/ပုသိမ်အိတ်၊ Keychain၊ ဇစ်ခေါင်း) အတွက် <b>အိတ်စာရင်း &amp; အဝင်</b> တွင် <b>⚡ ကုဒ်ထုတ်</b> နှိပ်ပါက ဂဏန်း ၁၃ လုံးပါ ကိုယ်ပိုင် Barcode (`201...`) ဖန်တီးပေးပါမည်။',
      'ဇယားဘေးရှိ <b>🏷️</b> ခလုတ် (သို့) အပေါ်မှ <b>🏷️ စတစ်ကာထုတ်မည်</b> ကို နှိပ်ပြီး <b>အရောင်/ဆိုဒ်၊ ဆိုင်အမည်၊ ရောင်းဈေး</b> ပြ/မပြ ရွေးကာ Print ထုတ်ကပ်နိုင်ပါသည်။',
      '<b>💰 ဈေးစစ် Mode</b> ဖွင့်ပြီး အိတ်ကို Scan ဖတ်ပါက ခြင်းတောင်းထဲ မထည့်ဘဲ ရောင်းဈေး၊ အရောင်/ဆိုဒ်နှင့် လက်ကျန်ကို ဖန်သားပြင်ကြီးကြီးဖြင့် ပြသပေးပါသည်။'
    ],
    tip: 'စတစ်ကာ ၁ မျိုးတည်း ထုတ်ချိန်တွင် <b>⬇️ SVG သိမ်းမည်</b> ဖြင့် ဖုန်းထဲ သိမ်းပြီး ပြင်ပ Label Printer App များတွင်လည်း သုံးနိုင်ပါသည်။'
  },
  {
    id: 'ch6',
    title: '၆။ အိတ်အဝင်စာရင်း၊ အရောင်/ဆိုဒ် ခွဲမှတ်ခြင်း &amp; ဖာ/ဒါဇင်/3-in-1 ခွဲရောင်း',
    keywords: 'inventory stock color size variant split carton dozen 3-in-1 set',
    steps: [
      '<b>👜 အိတ်စာရင်း &amp; အဝင်</b> Tab ရှိ <b>⚡ ပြည်တွင်း/နိုင်ငံခြား အိတ်မျိုးစုံနှင့် အသေးစားပစ္စည်းအစုံ (၄၆ မျိုး)</b> ခလုတ်ဖြင့် ကြိုတင်ထည့်ထားသော Barcode ပါ ပစ္စည်းစာရင်းကို ချက်ချင်း ထည့်နိုင်ပါသည်။',
      'အိတ်အသစ်ထည့်ချိန်တွင် <b>အရောင် / ဆိုဒ်</b> (ဥပမာ - Black / Medium, 24") နှင့် <b>Barcode</b> ကို တစ်ပါတည်း မှတ်သားထားပါ။',
      '<b>📦 ခွဲရောင်း:</b> ၁ ဖာ၊ ၁ ဒါဇင် သို့မဟုတ် 3-in-1 Combo Set အဝင်သွင်းထားပြီး <b>📦 ခွဲရောင်း</b> နှိပ်၍ ၁ လုံးချင်း လက်လီသို့ (သီးခြား လက်လီ Barcode ထည့်၍) အရင်းဈေးအချိုးကျ ခွဲထုတ်နိုင်ပါသည်။'
    ],
    tip: 'အဝင်စာရင်း၊ ဈေးနှုန်းနှင့် လက်ကျန်များ ပြင်/ဖျက်လိုပါက <b>Owner Password</b> ဖြင့်သာ ပြင်ဆင်ခွင့်ရှိပါသည်။'
  },
  {
    id: 'ch7',
    title: '၇။ အိတ်ပြင်ဆင်မှု (ဇစ်လဲ/ကြိုးပြင်)၊ အော်ဒါနှင့် Ticket Barcode စနစ်',
    keywords: 'repair order deposit zipper strap ticket barcode claim slip',
    steps: [
      '<b>🧵 ပြင်ဆင်/အော်ဒါ</b> Tab တွင် ဖောက်သည်အမည်/ဖုန်း၊ ပြင်ဆင်/မှာယူမည့်အိတ်၊ ကျသင့်ငွေနှင့် ပေးပြီးစရန်ငွေကို မှတ်တမ်းတင်ပါ။',
      'သိမ်းလိုက်သည်နှင့် <b>REP-...</b> ကုဒ်ပါသော အပ်ထည်ဘောင်ချာ (Barcode Ticket) အလိုအလျောက် ထွက်လာပါမည် — Print ထုတ်ပေးခြင်း (သို့) Viber ပို့ပေးနိုင်ပါသည်။',
      'ဖောက်သည် ပြန်လာယူချိန်တွင် ထို Ticket Barcode ကို POS (သို့) ပြင်ဆင်/အော်ဒါ Tab တွင် Scan ဖတ်လိုက်ရုံဖြင့် စာရင်းတန်းပွင့်လာပြီး <b>ကျန်ငွေရှင်း &amp; ဘောင်ချာထုတ်</b> နိုင်ပါသည်။'
    ],
    tip: 'စရန်ငွေ အပြည့်ပေးပြီးသား အပ်ထည်ဖြစ်ပါက <b>ပြီးစီးပြီ</b> အဖြစ် မှတ်သားပြီး အရောင်းငွေ နှစ်ထပ်မပေါင်းအောင် စနစ်က အလိုအလျောက် ထိန်းပေးပါသည်။'
  },
  {
    id: 'ch8',
    title: '၈။ ပျက်စီး / ဇစ်ပျက် / သားရေကွာ စာရင်း (Damaged Stock)',
    keywords: 'damage defect zipper peeling loss',
    steps: [
      '<b>⚠️ ပျက်စီး/ဇစ်ပျက်</b> Tab တွင် ပျက်စီးသွားသော အိတ်၊ အရေအတွက်နှင့် အကြောင်းအရင်း (ဇစ်ပျက်/သားရေကွာ/စက်ချုပ်ချို့ယွင်းမှု) ကို ရွေး၍ မှတ်တမ်းတင်ပါ။',
      'Owner Password အတည်ပြုပြီးသည်နှင့် လက်ကျန်စာရင်းမှ အလိုအလျောက် နုတ်ပေးပြီး အသားတင်အမြတ်တွက်ချက်မှုတွင် ထည့်သွင်းနုတ်ပေးပါမည်။'
    ],
    tip: 'ပျက်စီးစာရင်းမှားသွင်းမိပါက <b>ဖျက်မည်</b> နှိပ်၍ ဖျက်လိုက်လျှင် လက်ကျန်အရေအတွက် အလိုအလျောက် ပြန်ပေါင်းပေးပါမည်။'
  },
  {
    id: 'ch9',
    title: '၉။ ဘောင်ချာထုတ်နည်း (Bluetooth / Wi-Fi / USB Printer &amp; Viber)',
    keywords: 'receipt print printer bluetooth wifi usb viber',
    steps: [
      'အရောင်းအတည်ပြုပြီးသည်နှင့် ဘောင်ချာပုံစံ ပွင့်လာပါမည်။ (ဘောင်ချာဟောင်းများကိုလည်း မှတ်တမ်းဇယားမှ <b>🖨️ ဘောင်ချာ</b> နှိပ်၍ ပြန်ထုတ်နိုင်ပါသည်)',
      '<b>🔵 Bluetooth Printer:</b> Thermal 58mm / 80mm Bluetooth Printer အား ဖုန်း Bluetooth တွင် Pair လုပ်ထားပြီး နှိပ်ထုတ်ပါ။',
      '<b>🖨️ Wi-Fi / USB / Android Printer:</b> စက်ပစ္စည်း၏ System Print မှတစ်ဆင့် မြန်မာစာလုံး သပ်ရပ်စွာ ထုတ်ယူနိုင်ပါသည်။',
      '<b>📲 Viber / Messenger သို့ ပို့မည်:</b> စာရွက်မလိုဘဲ Customer ထံ ဘောင်ချာစာသား တိုက်ရိုက်ပို့နိုင်ပါသည်။'
    ],
    tip: 'Bluetooth Printer တွင် မြန်မာ Font မပါပါက <b>Wi-Fi / USB / Android Printer</b> ခလုတ်ကို အသုံးပြုပါ။'
  },
  {
    id: 'ch10',
    title: '၁၀။ ဆိုင်ခွဲ၊ Stock လွှဲပြောင်း၊ စရိတ်၊ အကြွေးနှင့် Excel ထုတ်နည်း',
    keywords: 'branch transfer expense credit receivable excel report backup',
    steps: [
      '<b>⚙️ ဆိုင်ခွဲ &amp; Password</b> Tab တွင် ဆိုင်ခွဲအရေအတွက်ကို မိမိစိတ်ကြိုက် ထပ်တိုး/ပြင်/ဖျက်နိုင်ပါသည်။',
      '<b>🚚 ဆိုင်ခွဲလွှဲပြောင်း</b> Tab ဖြင့် ဆိုင်(၁) မှ ဆိုင်(၂) သို့ အိတ်လွှဲပါက နှစ်ဆိုင်လုံး၏ လက်ကျန် အလိုအလျောက် တိုး/လျော့ ပေးပါသည်။',
      '<b>💸 စရိတ် &amp; အကြွေး</b> Tab တွင် သယ်ယူခ/ဆိုင်ခန်းခ စရိတ်များနှင့် Customer အကြွေး <b>ခွဲဆပ်/အပြေဆပ်</b> မှတ်တမ်းများ ထားနိုင်ပါသည်။',
      '<b>📊 Excel ထုတ်မည်:</b> Barcode၊ အရောင်/ဆိုဒ်၊ အရောင်း၊ အဝင်၊ ပြင်ဆင်/အော်ဒါ၊ ပျက်စီးစာရင်းနှင့် ပေါင်းချုပ် Report များကို Excel (`.xlsx`) ဖိုင်အဖြစ် တစ်ချက်နှိပ် ထုတ်သိမ်းနိုင်ပါသည်။'
    ],
    tip: 'လကုန်တိုင်း Excel ဖိုင်တစ်ကြိမ် ထုတ်သိမ်းထားခြင်းဖြင့် မိမိစာရင်းများကို အရန် (Backup) အဖြစ် လုံခြုံစွာ သိမ်းဆည်းထားနိုင်ပါသည်။'
  },
  {
    id: 'ch11',
    title: '၁၁။ Internet ပိတ်ထားချိန် Offline သုံးနည်းနှင့် Cloud Sync',
    keywords: 'offline online sync internet backup',
    steps: [
      'မီးပျက်ခြင်း၊ လိုင်းပြတ်ခြင်း ဖြစ်ပါက အပေါ်ဘားတွင် <b>● Offline</b> ဟု ပြနေပါမည်။',
      'ထိုအချိန်တွင်ပင် Barcode Scan၊ အရောင်း၊ ပြင်ဆင်/အော်ဒါ၊ ပျက်စီးစာရင်းနှင့် ဘောင်ချာထုတ်ခြင်း အားလုံးကို ဆက်လက်သုံးနိုင်ပါသည်။',
      'Internet ပြန်ဖွင့်လိုက်သည်နှင့် သိမ်းထားသမျှ စာရင်းအားလုံး Cloud ထဲသို့ အလိုအလျောက် <b>Sync</b> ပြန်တင်ပေးပါမည်။'
    ],
    tip: 'အပေါ်ဘားတွင် <b>Offline (2)</b> ကဲ့သို့ နံပါတ်ပြနေပါက Sync တင်ရန်ကျန်နေသော စာရင်းအရေအတွက် ဖြစ်ပါသည်။ Internet ပြန်ဖွင့်ပြီး <b>● Sync</b> ပြန်ဖြစ်မှ App Data ကို Clear လုပ်ပါ။'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Q: Barcode Scanner ချိတ်ထားပြီးနောက် ဖုန်း Keyboard ပျောက်သွားပါတယ်။ ဘယ်လိုပြန်ဖော်ရမလဲ?',
    a: 'ဖုန်း Settings → System (သို့) General Management → Languages & Input → Physical Keyboard → Show on-screen keyboard ကို ON ဖွင့်ပေးပါ။'
  },
  {
    q: 'Q: Scanner ဖတ်လိုက်တဲ့အခါ မြန်မာဂဏန်း ၀–၉ ဝင်နေပါတယ်။',
    a: 'ဤ App က မြန်မာဂဏန်း ၀–၉ ကို 0–9 အဖြစ် အလိုအလျောက် ပြောင်းဖတ်ပေးပါသည်။ အကောင်းဆုံးရလဒ်အတွက် Physical Keyboard ဘာသာစကားကို English (US) ပြောင်းထားပါ။'
  },
  {
    q: 'Q: Bluetooth Scanner နဲ့ Scan ဖတ်လိုက်ရင် စာလုံးအကုန်မဝင်ဘဲ ပြတ်နေပါတယ်။',
    a: 'POS အရောင်းရှိ ⚙️ Scanner စမ်းသပ် ခလုတ်ကို နှိပ်ပြီး Speed Mode ကို Slow (175ms) သို့ ပြောင်း၍ သိမ်းဆည်းပါ။'
  },
  {
    q: 'Q: ဖုန်းကင်မရာ Scan နှိပ်ရင် မပွင့်ဘဲ Error ပြနေပါတယ်။',
    a: 'ဖုန်း Settings → Apps → Simple Bag POS → Permissions → Camera → Allow only while using the app ရွေးချယ်ပြီး App ကို ပြန်ဖွင့်ပါ။'
  },
  {
    q: 'Q: Barcode Scan ဖတ်လိုက်ရင် ခြင်းတောင်းထဲ ၂ လုံးဆင့်တိုးသွားပါတယ်။',
    a: '260ms Double-Scan Guard ထည့်ထားပြီးဖြစ်သော်လည်း ဆက်ဖြစ်နေပါက Scanner စက်၏ User Manual မှ "Reset Factory Defaults" QR ကုဒ်ကို ဖတ်ပေးပါ။'
  },
  {
    q: 'Q: Search Box မှာ စာရိုက်နေစဉ် Keyboard ပျောက်သွားပါသလား?',
    a: 'မပျောက်စေရန် Search Box ကို ပြန်မဖျက်ဘဲ အိတ်ကတ်ပြားများကိုသာ Update လုပ်သည့် စနစ်နှင့် Cloud Sync စာရိုက်နေစဉ် စောင့်ဆိုင်းပေးသည့် စနစ်တို့ ထည့်သွင်းထားပါသည်။'
  }
];

export function renderGuideBookHTML(searchQuery = '') {
  const q = String(searchQuery || '').trim().toLowerCase();
  const chapters = GUIDE_CHAPTERS.filter((ch) => !q || `${ch.title} ${ch.keywords} ${ch.steps.join(' ')} ${ch.tip}`.toLowerCase().includes(q));
  const faqs = FAQ_ITEMS.filter((f) => !q || `${f.q} ${f.a}`.toLowerCase().includes(q));

  return `
    ${renderContactCardHTML('📞 သက်တမ်းတိုးရန်နှင့် အကူအညီ ဆက်သွယ်ရန်')}

    <div class="card">
      <div class="card-title">
        <span>📖 Simple Bag POS အသုံးပြုနည်း လမ်းညွှန်စာအုပ်</span>
        <span class="badge badge-active">Owner &amp; Cashier Guide</span>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <input id="guide-search-inp" type="text" placeholder="🔍 လမ်းညွှန် ရှာဖွေရန် (ဥပမာ - Barcode, Hang-Tag, Repair, Printer, Offline)..." value="${esc(searchQuery)}" />
      </div>

      <div id="guide-list-area">
        ${chapters.length === 0 && faqs.length === 0
          ? `<p style="font-size:12.5px; color:#64748b;">ရှာဖွေသော ခေါင်းစဉ် မတွေ့ပါ</p>`
          : chapters.map((ch, idx) => `
            <details class="guide-card" ${idx === 0 || q ? 'open' : ''}>
              <summary><span>${ch.title}</span><span>▾</span></summary>
              <div class="guide-body">
                ${ch.steps.map((st, sIdx) => `<div class="guide-step"><b>${sIdx + 1}.</b> ${st}</div>`).join('')}
                ${ch.tip ? `<div class="guide-tip">💡 <b>အကြံပြုချက်:</b> ${ch.tip}</div>` : ''}
              </div>
            </details>
          `).join('')}

        ${faqs.length > 0 ? `
          <details class="guide-card" ${q ? 'open' : ''}>
            <summary><span>❓ အမေးများသော ပြဿနာများနှင့် ဖြေရှင်းနည်း (FAQ)</span><span>▾</span></summary>
            <div class="guide-body">
              ${faqs.map((f) => `
                <div class="faq-item">
                  <div style="font-weight:800; color:#0f172a;">${f.q}</div>
                  <div style="color:#334155; margin-top:2px;">${f.a}</div>
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
      </div>
    </div>
  `;
}

export function bindGuideEvents(container, toastFn) {
  if (!container) return;
  container.querySelectorAll('[data-copy-phone]').forEach((btn) => {
    btn.onclick = async () => {
      const phone = btn.dataset.copyPhone;
      try {
        await navigator.clipboard.writeText(phone);
        if (toastFn) toast(`📋 ဖုန်းနံပါတ် (${phone}) Copy ကူးပြီးပါပြီ`);
      } catch (e) {
        if (toastFn) toast(`☎️ ${phone}`);
      }
    };
  });

  const inp = container.querySelector('#guide-search-inp');
  if (inp) {
    inp.addEventListener('input', (e) => {
      const ql = e.target.value.trim().toLowerCase();
      const listEl = container.querySelector('#guide-list-area');
      if (!listEl) return;
      const chapters = GUIDE_CHAPTERS.filter((ch) => !ql || `${ch.title} ${ch.keywords} ${ch.steps.join(' ')} ${ch.tip}`.toLowerCase().includes(ql));
      const faqs = FAQ_ITEMS.filter((f) => !ql || `${f.q} ${f.a}`.toLowerCase().includes(ql));
      listEl.innerHTML = (chapters.length === 0 && faqs.length === 0)
        ? `<p style="font-size:12.5px; color:#64748b;">ရှာဖွေသော ခေါင်းစဉ် မတွေ့ပါ</p>`
        : `
          ${chapters.map((ch, idx) => `
            <details class="guide-card" ${idx === 0 || ql ? 'open' : ''}>
              <summary><span>${ch.title}</span><span>▾</span></summary>
              <div class="guide-body">
                ${ch.steps.map((st, sIdx) => `<div class="guide-step"><b>${sIdx + 1}.</b> ${st}</div>`).join('')}
                ${ch.tip ? `<div class="guide-tip">💡 <b>အကြံပြုချက်:</b> ${ch.tip}</div>` : ''}
              </div>
            </details>
          `).join('')}
          ${faqs.length > 0 ? `
            <details class="guide-card" ${ql ? 'open' : ''}>
              <summary><span>❓ အမေးများသော ပြဿနာများနှင့် ဖြေရှင်းနည်း (FAQ)</span><span>▾</span></summary>
              <div class="guide-body">
                ${faqs.map((f) => `
                  <div class="faq-item">
                    <div style="font-weight:800; color:#0f172a;">${f.q}</div>
                    <div style="color:#334155; margin-top:2px;">${f.a}</div>
                  </div>
                `).join('')}
              </div>
            </details>
          ` : ''}
        `;
    });
  }
}

export function openQuickGuideModal(toastFn) {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-box wide">
      <div class="card-title">
        <span>📖 အသုံးပြုနည်း လမ်းညွှန် &amp; ဆက်သွယ်ရန်</span>
        <button id="qg-close" class="btn btn-xs btn-outline">✕ ပိတ်မည်</button>
      </div>
      <div id="qg-body">${renderGuideBookHTML('')}</div>
    </div>
  `;
  document.body.appendChild(modal);
  bindGuideEvents(modal.querySelector('#qg-body'), toastFn);
  modal.querySelector('#qg-close').onclick = () => modal.remove();
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

// END OF src/guide.js
