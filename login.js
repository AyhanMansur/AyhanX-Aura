(() => {
  const KEY = "ledger.v1", PWK = KEY + ".pw";
  const inp = $("#lpw"), err = $("#ler"), card = document.querySelector(".login-card");
  function $(s) { return document.querySelector(s); }

  inp.focus();

  // if a password is already stored for this session, let it through
  if (localStorage.getItem(PWK)) {
    fetch("/api/data", { headers: { "X-Access-Password": localStorage.getItem(PWK) }, cache: "no-store" })
      .then((r) => r.ok ? location.replace("index.html") : null);
  }

  $("#ltoggle").onclick = () => {
    inp.type = inp.type === "password" ? "text" : "password";
    inp.focus();
  };

  function shake() {
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }

  $("#lf").onsubmit = async (e) => {
    e.preventDefault();
    if (!inp.value) { err.textContent = "رمز را وارد کنید"; shake(); return; }
    const btn = e.submitter;
    if (btn) { btn.disabled = true; btn.textContent = "…"; }
    err.textContent = "";
    const r = await fetch("/api/data", {
      headers: { "X-Access-Password": inp.value },
      cache: "no-store"
    }).catch(() => null);
    if (r && (r.status === 200 || r.status === 204)) {
      localStorage.setItem(PWK, inp.value);
      location.replace("index.html");
      return;
    }
    err.textContent = "رمز نادرست است.";
    shake();
    inp.select();
    if (btn) { btn.disabled = false; btn.textContent = "ورود"; }
  };
})();
