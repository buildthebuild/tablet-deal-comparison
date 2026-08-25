// Plain-English explanations for each spec
const tips = {
  "screen-size": {
    title: "Screen Size",
    body: "The diagonal measurement of the screen in inches. Larger screens are better for watching videos and reading, while smaller ones (like 8\") are more portable and pocket-friendly."
  },
  "resolution": {
    title: "Resolution",
    body: "How many pixels the screen has (width × height). Higher numbers mean sharper text and images. 800×1280 / 800×1340 is standard HD for budget tablets — clear enough for everyday use but not as crisp as premium tablets."
  },
  "processor": {
    title: "Processor (CPU)",
    body: "The 'brain' of the tablet. An octa-core chip can handle multiple tasks at once. These MediaTek chips are entry-level — fine for browsing, streaming, and light apps, but they will struggle with heavy games or many apps open at the same time."
  },
  "ram": {
    title: "RAM (Memory)",
    body: "Temporary working memory. More RAM lets the tablet keep more apps open smoothly. 3 GB is basic (can feel slow with many apps). 4 GB is noticeably better for multitasking on budget tablets."
  },
  "storage": {
    title: "Storage",
    body: "Where apps, photos, and files are saved. 32 GB fills up quickly. 64 GB gives more breathing room. Both models support microSD cards so you can easily add extra storage (photos, videos, offline movies)."
  },
  "battery": {
    title: "Battery Capacity (mAh)",
    body: "Higher number usually means longer battery life. 5100–5500 mAh on an 8–8.7\" tablet typically gives a full day of mixed use (browsing + video). Actual life depends on brightness and what you do."
  },
  "android": {
    title: "Android Version",
    body: "The operating system version. Newer versions get better security and features. The Samsung Tab A7 Lite can be updated to Android 14. The TCL Tab 8 Plus ships with Android 13. Higher versions are preferable for longer support and app compatibility."
  },
  "connectivity": {
    title: "Connectivity",
    body: "How the tablet connects to the internet. Wi-Fi only works near a router. 4G LTE lets you use mobile data anywhere (needs a SIM card and plan). 'Unlocked' means it can work with most carriers."
  },
  "cameras": {
    title: "Cameras",
    body: "Useful for video calls and basic photos. 8 MP rear is decent for documents or quick shots. Front cameras (2–5 MP) are mainly for Zoom/FaceTime. These are not high-end camera tablets."
  }
};

// Elements
const tooltip = document.getElementById("tooltip");
const tipTitle = document.getElementById("tip-title");
const tipBody = document.getElementById("tip-body");
const closeBtn = document.querySelector(".close-tip");

// Open tooltip
document.querySelectorAll(".help").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.tip;
    const data = tips[key];
    if (!data) return;

    tipTitle.textContent = data.title;
    tipBody.textContent = data.body;
    tooltip.hidden = false;
  });
});

// Close tooltip
function closeTooltip() {
  tooltip.hidden = true;
}

closeBtn.addEventListener("click", closeTooltip);

tooltip.addEventListener("click", (e) => {
  if (e.target === tooltip) closeTooltip();
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !tooltip.hidden) {
    closeTooltip();
  }
});
