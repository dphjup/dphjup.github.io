"use strict";
(() => {
  const data = window.SITE_UPDATES || {};
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function addLink(parent, label, href) {
    if (typeof href !== "string" || !/^(https?:\/\/|mailto:|\.\.?\/)/i.test(href.trim())) return;
    const anchor = make("a", "", label);
    anchor.setAttribute("href", href.trim());
    if (/^https?:\/\//i.test(href)) anchor.rel = "noopener noreferrer";
    parent.append(anchor);
  }
  for (const profiles of document.querySelectorAll("[data-profile-links]")) {
    if (!window.SITE_UPDATES) continue;
    profiles.replaceChildren();
    if (data.email) addLink(profiles, "Email", "mailto:" + data.email);
    addLink(profiles, "CV", data.cv);
    addLink(profiles, "GitHub", data.github);
    addLink(profiles, "Scholar", data.scholar);
  }
  const list = document.getElementById("publication-list");
  for (const paper of Array.isArray(data.publications) ? data.publications : []) {
    if (!paper.title) continue;
    const items = Array.isArray(paper.links) ? paper.links : [];
    if (list) {
      const article = make("article", "publication-entry");
      article.append(make("h3", "", paper.title));
      if (paper.authors) article.append(make("p", "authors", paper.authors));
      if (paper.venue) article.append(make("p", "venue", paper.venue));
      if (paper.description) article.append(make("p", "", paper.description));
      const links = make("div", "entry-links");
      for (const item of items) addLink(links, item.label, item.url);
      article.append(links);
      list.append(article);
    }
    for (const summary of document.querySelectorAll("[data-research-links]")) {
      if (summary.dataset.researchLinks === paper.research) {
        for (const item of items) addLink(summary, item.label, item.url);
      }
    }
  }
  if (list && list.children.length) document.getElementById("publication-empty").hidden = true;
  const news = document.getElementById("news-list");
  if (news) for (const update of Array.isArray(data.news) ? data.news : []) {
    if (!update.text) continue;
    const row = make("li");
    const time = make("time", "", update.date || "");
    if (update.date) time.dateTime = update.date;
    const copy = make("span", "", update.text);
    if (update.link) { copy.append(" "); addLink(copy, update.link.label, update.link.url); }
    row.append(time, copy);
    news.append(row);
  }
  if (news && news.children.length) document.getElementById("home-updates").hidden = false;
})();
