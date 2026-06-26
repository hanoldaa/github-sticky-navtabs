const EXTENSION_WRAPPER_ID = "copilot-pr-sticky-tabs-wrapper";
const EXTENSION_NAV_ID = "copilot-pr-sticky-tabs-nav";

function getMainPrNav() {
  return document.querySelector('nav[aria-label="Pull request navigation tabs"]');
}

function getStickyHeader() {
  return document.querySelector('[data-component="PageHeader"][class*="StickyPullRequestHeader"]');
}

function buildTabsForStickyHeader(sourceNav) {
  const clonedNav = sourceNav.cloneNode(true);
  clonedNav.id = EXTENSION_NAV_ID;
  clonedNav.classList.add("copilot-pr-sticky-tabs-nav");
  clonedNav.setAttribute("data-copilot-pr-sticky-tabs", "true");
  return clonedNav;
}

function syncSelectedTab(stickyNav, sourceNav) {
  const sourceTabs = sourceNav.querySelectorAll('a[role="tab"], a.prc-TabNav-TabLink');
  const stickyTabs = stickyNav.querySelectorAll('a[role="tab"], a.prc-TabNav-TabLink');
  if (sourceTabs.length !== stickyTabs.length) return;

  sourceTabs.forEach((sourceTab, idx) => {
    const stickyTab = stickyTabs[idx];
    stickyTab.className = sourceTab.className;
    stickyTab.setAttribute("aria-selected", sourceTab.getAttribute("aria-selected") || "false");
    stickyTab.setAttribute("data-selected", sourceTab.getAttribute("data-selected") || "false");
  });
}

function ensureTabsInStickyHeader() {
  const sourceNav = getMainPrNav();
  const stickyHeader = getStickyHeader();
  if (!sourceNav) {
    console.warn("Could not find main PR navigation tabs. Copilot PR Sticky Tabs extension will not work.");
    return;
  }
  if(!stickyHeader) {
    console.warn("Could not find sticky PR header. Copilot PR Sticky Tabs extension will not work.");
    return;
  }

  stickyHeader.style.flexWrap = "wrap";
  
  let wrapper = document.getElementById(EXTENSION_WRAPPER_ID);
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.id = EXTENSION_WRAPPER_ID;
    wrapper.className = "copilot-pr-sticky-tabs-wrapper container-xl";
    wrapper.appendChild(buildTabsForStickyHeader(sourceNav));
    wrapper.style.width = "100%";
    wrapper.style.marginBottom = "calc(-1px - var(--base-size-8))";
    stickyHeader.appendChild(wrapper);
    return;
  }

  if (!stickyHeader.contains(wrapper)) {
    stickyHeader.appendChild(wrapper);
  }

  const stickyNav = wrapper.querySelector(`#${EXTENSION_NAV_ID}`);
  if (stickyNav) {
    syncSelectedTab(stickyNav, sourceNav);
  }
}

let scheduled = false;
function scheduleEnsureTabs() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    ensureTabsInStickyHeader();
  });
}

const observer = new MutationObserver(() => {
  scheduleEnsureTabs();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class", "aria-selected", "data-selected"]
});

["DOMContentLoaded", "turbo:render", "pjax:end", "popstate"].forEach((eventName) => {
  window.addEventListener(eventName, scheduleEnsureTabs, { passive: true });
});

scheduleEnsureTabs();
