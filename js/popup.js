document.getElementById("addprofilebtn").addEventListener("click", function () {
  const query = document.getElementById("profileid").value.trim().toLowerCase();
  if (query.length === 0) return;
  window.open(
    "https://www.google.com/maps/search/" + encodeURIComponent(query),
    "_blank"
  );
});
$(document).ready(function () {
  /* 2-A.  Permanently hide subscription-related controls */
  document.getElementById("managesubscription").style.display = "none";
  document.getElementById("upgradebtn").style.display = "none";
  document.getElementById("customerportal").style.display = "none";

  /* 2-B.  Populate the account banner with hard-coded unlimited stats */
  const accountBanner = document.getElementById("accountinfo");
  accountBanner.innerHTML = "Current Plan: Pro, Quota: Unlimited, Used: 0";

  /* 2-C.  Session buttons (“Login” / “Logout <name>”) retain cosmetic flow
           for completeness, even though login is not required. */
  chrome.storage.sync.get(null, function (store) {
    const displayName = store.displayName || "User";

    if (store.uid) {
      /* Already “logged in” – offer Logout */
      const loginBtn = document.getElementById("loginbtn");
      loginBtn.innerHTML = "Logout " + displayName;
      loginBtn.addEventListener("click", function () {
        chrome.storage.sync.clear();
        /* Reload the pop-up to reset the visual state */
        window.location.assign("popup.html");
      });
    } else {
      /* Not logged in – allow pseudo-login to mimic original UI */
      const loginBtn = document.getElementById("loginbtn");
      loginBtn.innerHTML = "Login";
      loginBtn.addEventListener("click", function () {
        /* In the unlimited build we simply write a dummy UID and name */
        chrome.storage.sync.set(
          { uid: "local-unlimited-uid", displayName: "Unlimited User" },
          function () {
            window.location.assign("popup.html");
          }
        );
      });
    }
  });
});
document
  .getElementById("upgradebtn")
  .addEventListener("click", function () {/* no-op */});
document
  .getElementById("customerportal")
  .addEventListener("click", function () {/* no-op */});
