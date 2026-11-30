// Shared questions, scoring and live data for the summit pages.
// Questions, weights, bands and caps match risk-profile.html, reworded for the person answering ("you").
(function(){
const Q = [
  {id:"horizon", w:20, en:"When will you need to use most of this money?", ms:"Bilakah anda perlu menggunakan sebahagian besar wang ini?",
   o:[["Within 3 years","Dalam 3 tahun"],["3 to 5 years","3 hingga 5 tahun"],["5 to 10 years","5 hingga 10 tahun"],["More than 10 years","Lebih 10 tahun"]]},
  {id:"goal", w:10, en:"What matters most for this money?", ms:"Apakah yang paling penting untuk wang ini?",
   o:[["Keep it safe, even if it barely grows","Kekal selamat, walaupun hampir tidak bertambah"],["Steady income with small ups and downs","Pendapatan stabil dengan turun naik kecil"],["Balanced growth over time","Pertumbuhan seimbang dari masa ke masa"],["Maximum long-term growth","Pertumbuhan jangka panjang maksimum"]]},
  {id:"loss", w:15, en:"What is the largest one-year fall you could accept without changing your plans?", ms:"Apakah kejatuhan setahun terbesar yang anda boleh terima tanpa mengubah pelan?",
   o:[["About 5%","Kira-kira 5%"],["About 10%","Kira-kira 10%"],["About 20%","Kira-kira 20%"],["30% or more","30% atau lebih"]]},
  {id:"react", w:15, en:"Your portfolio drops 25% in three months. What do you do?", ms:"Portfolio anda jatuh 25% dalam tiga bulan. Apakah tindakan anda?",
   o:[["Sell everything to stop further losses","Jual semua untuk elak kerugian lagi"],["Sell some and move it to cash or FD","Jual sebahagian dan pindah ke tunai atau FD"],["Hold and wait for recovery","Tahan dan tunggu pemulihan"],["Invest more while prices are low","Labur lebih semasa harga rendah"]]},
  {id:"trade", w:10, en:"Which portfolio would you pick? Worst and best year shown.", ms:"Portfolio mana pilihan anda? Tahun terburuk dan terbaik ditunjukkan.",
   o:[["A: −2% to +5%","A: −2% hingga +5%"],["B: −8% to +10%","B: −8% hingga +10%"],["C: −18% to +18%","C: −18% hingga +18%"],["D: −30% to +28%","D: −30% hingga +28%"]], rg:[[-2,5],[-8,10],[-18,18],[-30,28]]},
  {id:"know", w:10, en:"How would you describe your investment knowledge?", ms:"Bagaimana anda menilai pengetahuan pelaburan anda?",
   o:[["Little or none","Sedikit atau tiada"],["Basic: I know shares and bonds behave differently","Asas: saya tahu saham dan bon berbeza sifat"],["Good: I understand risk, diversification and fees","Baik: saya faham risiko, kepelbagaian dan yuran"],["Advanced: I follow markets and read fund reports","Mahir: saya ikuti pasaran dan baca laporan dana"]]},
  {id:"exp", w:5, en:"What have you invested in before?", ms:"Apakah pelaburan yang pernah anda buat?",
   o:[["Savings and fixed deposits only","Simpanan dan simpanan tetap sahaja"],["Unit trusts, ASB or EPF i-Invest","Unit amanah, ASB atau i-Invest KWSP"],["Shares or ETFs","Saham atau ETF"],["Leveraged products, options or crypto","Produk berleveraj, opsyen atau kripto"]]},
  {id:"income", w:10, en:"How stable is your income over the next five years?", ms:"Sejauh mana stabil pendapatan anda dalam lima tahun akan datang?",
   o:[["Uncertain or about to stop","Tidak pasti atau akan berhenti"],["Variable: commission, contract or business","Berubah-ubah: komisen, kontrak atau perniagaan"],["Stable salary","Gaji stabil"],["Stable and growing, or several sources","Stabil dan meningkat, atau beberapa sumber"]]},
  {id:"buffer", w:5, en:"How many months of expenses do you keep in cash outside this investment?", ms:"Berapa bulan perbelanjaan anda simpan dalam tunai di luar pelaburan ini?",
   o:[["None","Tiada"],["Less than 3 months","Kurang 3 bulan"],["3 to 6 months","3 hingga 6 bulan"],["More than 6 months","Lebih 6 bulan"]]}
];

const P = [
  {key:"slow", c:"--slow", lo:0, hi:39, en:"Slow", ms:"Perlahan",
   den:"Keeping your money steady matters more to you than fast growth. A mix weighted to bonds, sukuk and deposits fits you best.",
   dms:"Kestabilan wang lebih penting bagi anda berbanding pertumbuhan pantas. Campuran yang lebih kepada bon, sukuk dan deposit paling sesuai."},
  {key:"mod", c:"--mod", lo:40, hi:69, en:"Moderate", ms:"Sederhana",
   den:"You want growth and can sit through a bad year, but you still value a cushion. A balanced mix of equities with bonds and sukuk fits you best.",
   dms:"Anda mahu pertumbuhan dan boleh bertahan dalam tahun yang buruk, tetapi masih perlukan pelindung. Campuran seimbang ekuiti dengan bon dan sukuk paling sesuai."},
  {key:"agg", c:"--agg", lo:70, hi:100, en:"Aggressive", ms:"Agresif",
   den:"You have time and nerve for big swings in exchange for long-term growth. A mostly-equity mix fits you best, as long as your cash buffer stays in place.",
   dms:"Anda ada masa dan ketabahan untuk turun naik besar demi pertumbuhan jangka panjang. Campuran kebanyakannya ekuiti paling sesuai, selagi dana tunai anda kekal."}
];

// answers: array of 9 option indexes (0-3). Same weights, bands and caps as risk-profile.html.
function score(a){
  let s = 0;
  Q.forEach((q, i) => { s += q.w * a[i] / 3; });
  s = Math.round(s);
  let idx = s >= 70 ? 2 : s >= 40 ? 1 : 0;
  const A = {}; Q.forEach((q, i) => A[q.id] = a[i]);
  if (A.horizon === 0) idx = Math.min(idx, 0);
  if (A.buffer === 0) idx = Math.min(idx, 1);
  if (A.react === 0) idx = Math.min(idx, 1);
  return {s, p: idx};
}

function cleanEvent(v){ return String(v || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40); }

function cfg(){
  const c = window.SUMMIT_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  return {
    db: String(c.databaseURL || "").replace(/\/+$/, ""),
    event: cleanEvent(qs.get("event")) || cleanEvent(c.defaultEvent) || "summit",
    title: c.title || {}, voteURL: c.voteURL || "", qs
  };
}

// Store: Firebase Realtime Database over its REST API (no SDK), or a same-browser rehearsal store.
function store(conf){
  const path = `/summits/${conf.event}/responses`;
  if (conf.db){
    return {
      mode: "live",
      async submit(rec){
        const res = await fetch(conf.db + path + ".json", {method: "POST", headers: {"Content-Type": "application/json"},
          body: JSON.stringify(Object.assign({}, rec, {t: {".sv": "timestamp"}}))});
        if (!res.ok) throw new Error("HTTP " + res.status);
      },
      subscribe(onAll, onStatus){
        let all = {}, es, retry = 1000;
        const open = () => {
          es = new EventSource(conf.db + path + ".json");
          es.onopen = () => { retry = 1000; onStatus("live"); };
          const apply = (kind, raw) => {
            const m = JSON.parse(raw); const keys = m.path.split("/").filter(Boolean);
            if (!keys.length){ all = kind === "put" ? (m.data || {}) : Object.assign(all, m.data || {}); }
            else if (keys.length === 1){ if (m.data === null) delete all[keys[0]]; else all[keys[0]] = kind === "put" ? m.data : Object.assign(all[keys[0]] || {}, m.data); }
            else { const r = all[keys[0]] = all[keys[0]] || {}; r[keys[1]] = m.data; }
            for (const k in all){ if (all[k] === null) delete all[k]; }
            onAll(all);
          };
          es.addEventListener("put", e => apply("put", e.data));
          es.addEventListener("patch", e => apply("patch", e.data));
          es.addEventListener("cancel", () => { onStatus("denied"); es.close(); });
          es.onerror = () => { onStatus("reconnecting"); if (es.readyState === 2){ setTimeout(open, retry); retry = Math.min(retry * 2, 15000); } };
        };
        open();
      }
    };
  }
  const key = "summit-local-" + conf.event;
  let bc = null; try { bc = new BroadcastChannel(key); } catch (e) {}
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { return {}; } };
  return {
    mode: "local",
    async submit(rec){
      const all = read(); all["l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)] = Object.assign({}, rec, {t: Date.now()});
      try { localStorage.setItem(key, JSON.stringify(all)); } catch (e) {}
      if (bc) bc.postMessage("u");
    },
    subscribe(onAll, onStatus){
      onStatus("local"); onAll(read());
      if (bc) bc.onmessage = () => onAll(read());
      addEventListener("storage", e => { if (e.key === key) onAll(read()); });
    },
    clear(){ try { localStorage.removeItem(key); } catch (e) {} if (bc) bc.postMessage("u"); }
  };
}

window.SUMMIT = {Q, P, score, cfg, store, cleanEvent};
})();
