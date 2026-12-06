/* Social-Icons (Instagram, Etsy …) – erscheinen überall, wo data-social im HTML steht.
   Die Links trägst du in config.js unter "social" ein. Leerer Link = Symbol wird ausgeblendet. */
(function(){
  const S=(window.NC&&window.NC.social)||[];
  const icons={
    instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z"/></svg>',
    etsy:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h11.6l.4 4.6h-1.3c-.5-2.2-1.2-2.9-3.4-2.9H10v6h2.6c1.6 0 2-.6 2.2-2.2H16v6.2h-1.2c-.2-1.6-.6-2.3-2.2-2.3H10v5.4c0 1.3.6 1.8 2 1.8h1.7c2.2 0 3.1-.8 3.9-3.4h1.3l-.6 5.3H6v-1.1c1.4-.2 1.7-.5 1.7-1.6V6.2c0-1.1-.3-1.4-1.7-1.6V3.5Z"/></svg>',
    facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.4v3.2h2.8V22h3.3Z"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a8 8 0 0 0 4.4 1.4V6.7c-2.4 0-4.4-2-4.4-4.7Z"/></svg>'
  };
  const links=S.filter(s=>s.url&&icons[s.name.toLowerCase()]);
  const html=links.map(s=>`<a class="soc soc-${s.name.toLowerCase()}" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${icons[s.name.toLowerCase()]}</a>`).join("");
  document.querySelectorAll("[data-social]").forEach(el=>{el.innerHTML=html;el.hidden=!links.length});
})();
