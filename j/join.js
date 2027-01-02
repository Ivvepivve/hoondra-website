(function () {
  var alphabet = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
  var params = new URLSearchParams(location.search);
  var raw = params.get("c") || location.pathname.replace(/^.*\/j\/?/, "").replace(/\/.*$/, "");
  var code = (raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  var valid = alphabet.test(code);

  if (!valid) {
    document.getElementById("code-box").classList.add("hidden");
    document.getElementById("code-step").querySelector("p").textContent =
      "Öppna Hoondra och skapa ett konto. Be den som bjöd in dig om gruppens kod.";
    document.getElementById("copy").classList.add("hidden");
    return;
  }

  document.getElementById("code").textContent = code;
  // A personal e-mail invitation's token goes along, so joining answers that very invitation.
  var token = (params.get("i") || "").toLowerCase();
  document.getElementById("open-app").href = "com.ivvepivve.hoondra://join/" + code +
    (/^[0-9a-f]{32}$/.test(token) ? "?i=" + token : "");

  var note = document.getElementById("copied");
  function copy() {
    if (!navigator.clipboard) return Promise.resolve(false);
    return navigator.clipboard.writeText(code).then(function () {
      note.textContent = "Koden " + code + " är kopierad ✓";
      return true;
    }, function () { return false; });
  }
  document.getElementById("copy").addEventListener("click", copy);
  // Copy on the way to TestFlight, so the code waits in the clipboard when the app opens.
  document.getElementById("get-app").addEventListener("click", function () { copy(); });
})();
