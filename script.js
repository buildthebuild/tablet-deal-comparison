// Plain-English explanations
const tips = {
  screen: {
    title: "Screen Size & Resolution",
    body: "The size of the display (in inches) and how sharp it is. Higher resolution numbers mean clearer text and images. These are solid HD screens for everyday use and streaming."
  },
  processor: {
    title: "Processor",
    body: "The chip that runs the tablet. These octa-core MediaTek processors handle browsing, video, and light apps well. They are entry-level, so heavy games or lots of open apps will feel slower."
  },
  memory: {
    title: "RAM & Storage",
    body: "RAM is working memory (more = smoother multitasking). Storage is where apps and files live. 32 GB fills up fast; 64 GB is better. Both support microSD cards so you can easily add more space."
  },
  battery: {
    title: "Battery",
    body: "Higher mAh usually means longer battery life. 5100–5500 mAh on these tablets typically lasts a full day of mixed use. Brightness and video streaming affect actual life the most."
  },
  android: {
    title: "Android Version",
    body: "The operating system version. Newer is better for security and features. The Samsung can update to Android 14. The TCL ships with Android 13. Higher versions keep apps working longer."
  },
  connectivity: {
    title: "Connectivity",
    body: "How the tablet gets online. 4G LTE lets you use a mobile data plan anywhere (needs a SIM). Wi-Fi works at home or public networks. Unlocked means it works with most carriers."
  }
};

const tooltip = document.getElementById("tooltip");
const tipTitle = document.getElementById("tip-title");
const tipBody = document.getElementById("tip-body");
const closeBtn = document.querySelector(".close");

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

function closeTooltip() {
  tooltip.hidden = true;
}

closeBtn.addEventListener("click", closeTooltip);
tooltip.addEventListener("click", (e) => {
  if (e.target === tooltip) closeTooltip();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !tooltip.hidden) closeTooltip();
});
