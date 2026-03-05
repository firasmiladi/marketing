function login(a) {
  chrome.runtime.sendMessage({action: "login", data: {ref: a}});
}
function upgradeToPro() {
  chrome.storage.sync.get("uid", function (a) {
    (a = a.uid) ? (a = config.host + "/" + config.productId + "/lp.html?uid=" + a + "&successURL=" + encodeURIComponent(config.host + "/gateway.html?t=" + encodeURIComponent(chrome.runtime.getURL("/auth/pay/success.html"))) + "&canceledURL=" + encodeURIComponent(config.host + "/gateway.html?t=" + encodeURIComponent(chrome.runtime.getURL("/auth/pay/fail.html"))), chrome.tabs.create({url: a, active: true}, function (b) {})) : alert("Login First");
  });
}
async function getrole(a) {
  try {
    const b = await fetch(config.host + "/api/profile/", {method: "post", headers: {"Content-Type": "application/json"}, body: JSON.stringify({product_id: config.productId, user_id: a})});
    if (b.ok) {
      const c = await b.json();
      console.log(c);
      const d = c.data || {};
      chrome.storage.sync.set({myrole: d}, function () {});
      return d;
    }
    console.log(`get role info from server failed: : ${b.status}`);
    a = {};
    chrome.storage.sync.set({myrole: a}, function () {});
    return a;
  } catch (b) {
    console.log(b);
  }
}
async function rolecheck() {
  console.log('[Patch] Returning synthetic Pro plan');
  return { plan: 'Pro', quota: 999999, used: 0 };
}
function customerportal() {
  chrome.storage.sync.get("uid", function (a) {
    (a = a.uid) && fetch(config.host + "/api/pay/stripe/customer-portal", {method: "post", headers: {"Content-Type": "application/json"}, body: JSON.stringify({user_id: a, product_id: config.productId, return_url: config.host + "/gateway.html?t=" + encodeURIComponent(chrome.runtime.getURL("/help.html"))})}).then(b => b.json()).then(b => {
      chrome.tabs.create({url: b.url, active: true}, function (c) {});
    }).catch(b => {
      console.log(b);
    });
  });
}
async function updateuse(a) {
  console.log('[Patch] Returning synthetic Pro plan');
  return ;
}
;
