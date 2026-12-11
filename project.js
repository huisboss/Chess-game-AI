// AI Chess Game — optional website configuration.
// The homepage also works without JavaScript. Photos are embedded in index.html.
window.PROJECT = {
  id: 'SP-14',
  color: 'Green',
  title: 'AI Chess Game',
  source: 'https://github.com/ComradeRayGun/Senior-Project-Chess',
  video: 'https://www.youtube.com/watch?v=p4KL-fvpHns',
  bot: 'https://lichess.org/@/BlindnessSoup',
  members: [
    { name: 'Zhenyu Hu', role: 'UI / UX Development' },
    { name: 'Liam Tolentino', role: 'Team Member' },
    { name: 'Diego Mandujano', role: 'Team Member' },
    { name: 'Bodie Reed', role: 'Team Member' }
  ],
  documents: [
    { name: 'Final Report', file: 'https://go.fliplink.me/view/C5B1CAD1-E13B-49FD-BBA2-A99E6A355D20' }
  ]
};

(() => {
  const p = window.PROJECT;
  const setLink = (selector, url) => {
    const link = document.querySelector(selector);
    if (link && url) link.href = url;
  };
  const info = document.getElementById('project-info');
  if (info) info.textContent = `Project ID: ${p.id || 'Pending confirmation'}${p.color ? ' · Project Color: ' + p.color : ''}`;
  setLink('#docs a', p.documents[0].file);
  setLink('#actions a:nth-child(1)', p.source);
  setLink('#actions a.video', p.video);
  setLink('#actions a.bot', p.bot);
  document.querySelectorAll('#members .member').forEach((card, i) => {
    const member = p.members[i];
    if (!member) return;
    card.querySelector('strong').textContent = member.name;
    card.querySelector('small').textContent = member.role;
    // Keep the original embedded photograph, independent of assets/ paths.
  });
})();
