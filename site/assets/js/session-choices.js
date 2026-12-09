(() => {
  function openSavedProduct() {
    if (/^#model-(A-10|B-20|C-30)$/.test(location.hash)) {
      location.replace("../../examples/product-details/index.html" + location.hash);
    }
  }

  window.addEventListener("hashchange", openSavedProduct);
  openSavedProduct();

  const trigger = document.getElementById("session-drawer-trigger");
  const drawer = document.getElementById("session-drawer");
  if (typeof drawer.showModal !== "function") return;

  trigger.addEventListener("click", () => drawer.showModal());
  drawer.addEventListener("close", () => trigger.focus({ preventScroll: true }));
  trigger.hidden = false;
})();
