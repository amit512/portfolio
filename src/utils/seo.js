export function setTitle(title) {
  document.title = title ? `${title} – OPK` : 'Om Prakash Karn – Portfolio';
}

export function setMetaDescription(desc) {
  let el = document.querySelector('meta[name="description"]');
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', 'description');
    document.head.appendChild(el);
  }
  el.setAttribute('content', desc);
}


