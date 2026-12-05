export const PAGES = ["hi", "projects", "skills"];
export const TABS = ["projects", "experience", "volunteering"];

export const hrefs = {
  page: (page) => `#${page}`,
  tab: (tab) => `#projects?tab=${tab}`,
  project: (id) => `#projects?tab=projects&item=${id}`,
};

export function parseHash(hash) {
  const [path, query = ""] = hash.replace(/^#/, "").split("?");
  const params = new URLSearchParams(query);
  const tab = params.get("tab");

  return {
    page: PAGES.includes(path) ? path : "hi",
    tab: TABS.includes(tab) ? tab : "projects",
    item: params.get("item"),
  };
}
