document.addEventListener("DOMContentLoaded", () => {
  // Fungsi sederhana untuk menunjukkan interaksi menu di konten utama
  window.toggleMenu = () => {
    alert("Menu opsi (more_vert) diklik!");
  };

  // --- LOGIKA SIDEBAR ---
  const sidebar = document.getElementById("sidebar");
  const openBtn = document.getElementById("openSidebar");
  const closeBtn = document.getElementById("closeSidebar");
  const body = document.body;

  const openSidebar = () => {
    sidebar.classList.add("open");
    body.style.overflow = "hidden";
  };

  const closeSidebar = () => {
    sidebar.classList.remove("open");
    body.style.overflow = "auto";
  };

  if (openBtn) openBtn.addEventListener("click", openSidebar);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);

  // --- LOGIKA TAB DINAMIS ---
  const navItems = document.querySelectorAll(".class-nav .nav-item");
  const tabContents = document.querySelectorAll(
    ".tab-content-wrapper .tab-content"
  );

  const switchTab = (tabId) => {
    // 1. Nonaktifkan semua tab navigasi dan sembunyikan semua konten
    navItems.forEach((item) => {
      item.classList.remove("active");
    });

    tabContents.forEach((content) => {
      content.classList.add("hidden");
    });

    // 2. Aktifkan tab yang dipilih
    const activeNavItem = document.querySelector(
      `.class-nav .nav-item[data-tab="${tabId}"]`
    );
    if (activeNavItem) {
      activeNavItem.classList.add("active");
    }

    // 3. Tampilkan konten yang dipilih
    const activeContent = document.getElementById(`content-${tabId}`);
    if (activeContent) {
      activeContent.classList.remove("hidden");
    }
  };

  // Tambahkan event listener untuk setiap tab
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  // Default: Tampilkan konten 'forum' saat halaman dimuat
  switchTab("forum");
});
