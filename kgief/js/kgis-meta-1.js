// Update campaign metadata and the supplied graph without duplicating entities.
(function () {
  const meta = window.KGI_PAGE_META || {};
  if (!meta.slug || !meta.title || !meta.description) return;
  const url = `https://event.kgi.com.tw/news/event/${meta.slug}/index.html`;
  const image = `https://event.kgi.com.tw/news/event/${meta.slug}/images/${meta.image}`;
  document.title = meta.title;
  function setMeta(selector, attributes) {
    let node = document.querySelector(selector);
    if (!node) { node = document.createElement('meta'); document.head.appendChild(node); }
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  }
  setMeta('meta[name="description"]', { name: 'description', content: meta.description });
  Object.entries({title:meta.ogTitle || meta.title,description:meta.ogDescription || meta.description,url,image}).forEach(([key,value]) => {
    setMeta(`meta[property="og:${key}"]`, { property: `og:${key}`, content:value });
  });
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
  canonical.href = url;
  const schemaNode = document.getElementById('ld-site');
  if (!schemaNode) return;
  const schema = JSON.parse(schemaNode.textContent);
  const page = schema['@graph'].find(node => node['@type'] === 'WebPage');
  const breadcrumb = schema['@graph'].find(node => node['@type'] === 'BreadcrumbList');
  if (page) Object.assign(page, { '@id':url+'#webpage', url, name:meta.title, description:meta.description, breadcrumb:{'@id':url+'#breadcrumb'} });
  if (breadcrumb) { breadcrumb['@id'] = url+'#breadcrumb'; Object.assign(breadcrumb.itemListElement[1], {name:meta.title,item:url}); }
  schemaNode.textContent = JSON.stringify(schema);
})();

// =========================
// 自動產 FAQ Schema（FAQPage）
// =========================

(function () {
  function buildFaqSchema() {
    const qaItems = document.querySelectorAll(".qa-list");
    if (!qaItems || qaItems.length === 0) return false;

    const faqEntities = [];

    qaItems.forEach((item) => {
      const questionEl = item.querySelector(".qa-list-tit");
      const answerEl = item.querySelector(".qa-list-content");
      if (!questionEl || !answerEl) return;

      const questionCopy = (questionEl.querySelector("button") || questionEl).cloneNode(true);
      questionCopy.querySelectorAll("span").forEach(node => node.remove());
      const questionText = questionCopy.textContent.replace(/\s+/g, " ").trim();
      const answerHtml = answerEl.innerHTML.trim();

      faqEntities.push({
        "@type": "Question",
        name: questionText,
        acceptedAnswer: {
          "@type": "Answer",
          text: answerEl.textContent.replace(/\s+/g, " ").trim()
        },
      });
    });

    const faqJson = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqEntities,
    };

    let script = document.getElementById("ld-faq");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "ld-faq";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(faqJson);

    console.log("✅ FAQ Schema 已自動生成：", faqJson);
    return true;
  }

  function waitForQaThenBuild() {
    if (buildFaqSchema()) return;
    const obs = new MutationObserver(() => {
      if (buildFaqSchema()) obs.disconnect();
    });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), 3000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForQaThenBuild);
  } else {
    waitForQaThenBuild();
  }
  window.KGI_buildFaqSchema = buildFaqSchema;
})();
