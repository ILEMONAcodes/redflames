'use client';

import { useEffect } from 'react';

const pending = '[data-reveal]:not([data-reveal-visible])';
const visiblePortion = 0.08;

export function RevealOnView() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < visiblePortion) continue;
        const animate = !entry.target.contains(document.activeElement);
        entry.target.setAttribute('data-reveal-visible', String(animate));
        observer.unobserve(entry.target);
      }
    }, { threshold: visiblePortion });

    function visit(node: Node, action: (element: Element) => void) {
      if (!(node instanceof Element)) return;
      if (node.matches(pending)) action(node);
      node.querySelectorAll(pending).forEach(action);
    }

    visit(document.body, element => observer.observe(element));
    const changes = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => {
          if (!node.isConnected) visit(node, element => observer.unobserve(element));
        });
        record.addedNodes.forEach(node => {
          if (node.isConnected) visit(node, element => observer.observe(element));
        });
      }
    });
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
