const source = document.querySelector('meta[name="hmt-project-source"]');
const gallery = document.querySelector('#cong-trinh .projects');

function projectCard(project, endpoint) {
  if (!project || typeof project.image !== 'string' || !/^\/(media|uploads)\/[a-z0-9.-]+$/i.test(project.image)) return null;
  if (typeof project.url !== 'string' || !/^\/cong-trinh\/[a-z0-9-]{1,64}$/.test(project.url)) return null;
  for (const field of ['title', 'category', 'summary', 'alt']) {
    if (typeof project[field] !== 'string') return null;
  }
  const article = document.createElement('article');
  article.className = 'project';
  const link = document.createElement('a');
  link.className = 'project-link';
  link.href = new URL(project.url, endpoint).href;

  const photo = document.createElement('img');
  photo.src = new URL(project.image, endpoint).href;
  photo.alt = project.alt;
  photo.width = 640;
  photo.height = 480;
  photo.loading = 'lazy';
  photo.decoding = 'async';

  const caption = document.createElement('div');
  caption.className = 'caption';
  const category = document.createElement('span');
  category.className = 'tag';
  category.textContent = project.category;
  const title = document.createElement('h3');
  title.textContent = project.title;
  const summary = document.createElement('p');
  summary.textContent = project.summary;
  const more = document.createElement('span');
  more.className = 'project-more';
  more.textContent = 'Xem chi tiết';
  caption.append(category, title, summary, more);
  link.append(photo, caption);
  article.append(link);
  return article;
}

async function refreshProjects() {
  if (!source || !gallery) return;
  const endpoint = new URL(source.content);
  try {
    const response = await fetch(endpoint, {credentials: 'omit', cache: 'no-store'});
    if (!response.ok) return;
    const projects = await response.json();
    if (!Array.isArray(projects)) return;
    const cards = projects.map(project => projectCard(project, endpoint)).filter(Boolean);
    if (cards.length !== projects.length) return;
    if (cards.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'Hình ảnh công trình đang được cập nhật.';
      gallery.replaceChildren(empty);
    } else {
      gallery.replaceChildren(...cards);
    }
  } catch {
    // Keep the sample portfolio available if the live gallery is offline.
  }
}

refreshProjects();
