const revealEls = Array.from(document.querySelectorAll('.reveal'));

  // stagger elements that share the same parent (cards in a grid, links in a list, etc.)
  const siblingGroups = new Map();
  revealEls.forEach(el=>{
    const parent = el.parentElement;
    if(!siblingGroups.has(parent)) siblingGroups.set(parent, []);
    siblingGroups.get(parent).push(el);
  });
  siblingGroups.forEach(group=>{
    group.forEach((el, i)=>{
      el.style.transitionDelay = `${Math.min(i, 6) * 90}ms`;
    });
  });

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold:0.15 });
  revealEls.forEach(el=>io.observe(el));
