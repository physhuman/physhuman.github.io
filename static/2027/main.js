{
  const $ = id => document.getElementById(id);
  const initials = n => n.split(" ").filter(w => /^[A-Z]/.test(w)).map(w => w[0]).filter((c, i, a) => i === 0 || i === a.length - 1).join("");
  const face = p => p.photo ? `<img src="${p.photo}" alt="${p.name}" width="320" height="320" loading="lazy">` : `<span class="face" aria-hidden="true">${initials(p.name)}</span>`;

  const now = Date.now(), next = MILESTONES.findIndex(m => new Date(m.end) > now);
  $("milestones").innerHTML = MILESTONES.map((m, i) => `<li class="${i === next ? "next" : i < next || next < 0 ? "done" : ""}"><b>${m.date}</b><span>${m.what}</span><small>${m.track}</small></li>`).join("");
  if (next >= 0) {
    // Opening and workshop dates count to the day itself; deadlines count to the end of the day.
    const days = Math.floor((new Date(MILESTONES[next].end) - now) / 864e5);
    $("next").textContent = MILESTONES[next].what + (days > 1 ? ` in ${days} days` : days === 1 ? " tomorrow" : " today");
  }

  $("topics").innerHTML = TOPICS.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("");
  $("schedule").innerHTML = PROGRAM.map(([a, b, k, t, d]) => `<li class="${k.toLowerCase()}"><time>${a}–${b}</time><span class="kind">${k}</span><p><b>${t}</b>${d ? `<span>${d}</span>` : ""}</p></li>`).join("");
  $("speakerlist").innerHTML = SPEAKERS.map(s => `<article>${face(s)}<div><h3><a href="${s.url}">${s.name}</a></h3><p class="aff">${s.role}, ${s.aff}</p><p class="focus">Talk title: ${s.title}</p><p>${s.bio}</p></div></article>`).join("");
  const people = l => l.map(p => `<a href="${p.url}">${face(p)}<b>${p.name}</b><span>${p.role}</span><span>${p.aff}</span></a>`).join("");
  $("leads").innerHTML = people(LEADS);
  $("co").innerHTML = people(COORGANIZERS);
  $("keynotes").innerHTML = KEYNOTES_2026.map(p => `<a href="${p.url}">${face(p)}<span><b>${p.name}</b>${p.aff}</span></a>`).join("");
  $("papers").innerHTML = PAPERS_2026.map(([t, a, u, o]) => `<li>${u ? `<a href="${u}">${t}</a>` : `<strong>${t}</strong>`}<span>${a}${o ? " <b>Spotlight</b>" : ""}</span></li>`).join("");
}
