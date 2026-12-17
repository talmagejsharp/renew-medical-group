function heading(post) {
  return post.body.match(/<h1>(.*?)<\/h1>/s)[1].trim();
}

function card(post) {
  return `<a class="story" href="/${post.slug}/">
    <img src="${post.thumbnail || post.image}" alt="" loading="lazy">
    <h3>${heading(post)}</h3>
  </a>`;
}

function hero(title, image) {
  return `<section class="page-hero" style="--photo: url('${image}')"><div><h1>${title}</h1></div></section>`;
}

export function article(post, posts) {
  const related = post.related.split(" ").map((slug) => posts.find((p) => p.slug === slug));
  return `${hero(heading(post), post.image)}
    <article class="article wrap">
      <img src="${post.image}" alt="">
      ${post.body.replace(/<h1>.*?<\/h1>/s, "")}
    </article>
    <section class="band warm"><div class="wrap">
      <h2>Related News &amp; Insights</h2>
      <div class="stories related">${related.map(card).join("")}</div>
    </div></section>`;
}

export function blogPages(posts) {
  const size = 12;
  const count = Math.ceil((posts.length - 1) / size);
  return Array.from({ length: count }, (_, i) => {
    const feature = posts[i];
    const others = posts.slice(i * size + 1, i * size + 1 + size);
    const links = Array.from(
      { length: count },
      (_, n) =>
        `<a href="${n ? "/blog/page/" + (n + 1) + "/" : "/blog/"}" ${i === n ? 'aria-current="page"' : ""}>${n + 1}</a>`,
    );
    return {
      slug: i ? "blog/page/" + (i + 1) : "blog",
      title: "Blog - Renew Medical Group",
      description:
        "Expert insights on medical leadership, clinical compliance, and operational best practices for addiction and behavioral health treatment programs.",
      body: `${hero("Blog", "/images/Copy-of-image-13.png")}
        <div class="wrap blog">
          <a class="feature" href="/${feature.slug}/"><img src="${feature.thumbnail || feature.image}" alt="">
            <div><h2>${heading(feature)}</h2>${feature.excerpt ? `<p>${feature.excerpt}</p>` : ""}</div>
          </a>
          <div class="stories">${others.map(card).join("")}</div>
          <nav class="pager" aria-label="Blog pages">${links.join("")}</nav>
        </div>`,
    };
  });
}
