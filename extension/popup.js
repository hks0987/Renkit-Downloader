const APP = "http://127.0.0.1:18123";
const $ = id => document.getElementById(id);

function show(kind, state, hint) {
  $("dot").className = "dot " + kind;
  $("state").textContent = state;
  $("hint").textContent = hint || "";
}

async function checkStatus() {
  try {
    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 1500);
    const r = await fetch(APP + "/ping", { signal: ctl.signal });
    const j = await r.json();
    if (j.running) show("ok", "Renkit is open", "New downloads go straight to it.");
    else show("ok", "Link catcher is ready", "Renkit opens by itself when a download is sent.");
  } catch (e) {
    show("bad", "Renkit isn't listening", "Start Renkit, or install the link catcher (see README). Until then your browser downloads normally.");
  }
}

async function init() {
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  $("enabled").checked = enabled !== false;
  $("enabled").addEventListener("change", () => chrome.storage.local.set({ enabled: $("enabled").checked }));
  $("open").addEventListener("click", async () => {
    show("ok", "Opening Renkit...", "");
    try { await fetch(APP + "/open", { method: "POST", headers: { "X-ResumeFetch": "1" } }); }
    catch (e) { show("bad", "Could not reach Renkit", "Start Renkit or the link catcher first."); return; }
    setTimeout(checkStatus, 2500);
  });
  checkStatus();
}
init();
