// 同一张画面从窗口边缘铺到另一边。只移动取景中心，不用矩形切出局部。
export function caption(stage, panel, compose) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const light = document.createElementNS(ns, 'path'), ink = document.createElementNS(ns, 'path');
  const dot = document.createElementNS(ns, 'circle');
  svg.setAttribute('class', 'fc-leader');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.display = 'none';
  svg.append(light, ink, dot);
  stage.append(svg);
  let portrait, endX, endY, width, height, centerX, centerY;
  let lastX, lastY;
  function hide() { if (!svg.style.display) svg.style.display = 'none'; }
  // 只有换选、窗口大小或文字排版发生改变时才读页面尺寸。
  function measure(active, open) {
    // 即使物件没动，换行、转屏或重排也会改变图注一端的位置。
    lastX = lastY = undefined;
    width = stage.clientWidth; height = stage.clientHeight;
    if (!width || !height) return;
    centerX = width / 2; centerY = height / 2;
    let size = Math.min(1170, width * 1.06, height * 1.15);
    portrait = false;
    if (!active) hide();
    if (open) {
      const rect = panel.getBoundingClientRect();
      if (active) {
        const head = panel.querySelector('h2');
        if (!head) return;
        const heading = head.getBoundingClientRect();
        portrait = getComputedStyle(panel).getPropertyValue('--portrait').trim() === '1';
        endX = rect.left - (portrait ? 10 : 17);
        endY = Math.round(Math.min(heading.top + Math.min(22, heading.height / 2), rect.bottom - 26));
        if (portrait) {
          centerX = width * .455;
          centerY = (rect.bottom + height - 44) / 2;
          size = Math.min(width * 1.11, (height - rect.bottom - 44) * 1.33);
          stage.style.setProperty('--end', rect.bottom + 'px');
        } else {
          centerX = rect.left * .475;
          centerY = height * .508;
          size = Math.min(rect.left * 1.02, height * 1.21);
        }
      } else if (rect.left < 2) {
        centerY = rect.top * .5 + 16;
        size = Math.min(width * 1.06, (rect.top - 48) * 1.13);
      } else {
        centerX = rect.left / 2;
        size = Math.min(1130, (rect.left - 10) * 1.04, height * 1.1);
      }
    } else if (width < height) {
      size = Math.min(width, (height - 112) * 1.16);
      centerY -= Math.min(20, height * .024);
    } else if (height <= 520 && !document.body.classList.contains('immersed')) {
      // 横屏时灯塔、风车和瀑布需要避开上下两排按钮。
      size = Math.min(size, (height - 100) * 1.25);
    }
    compose(width, height, centerX, centerY, Math.max(100, size));
  }
  // 指线有一根细浅色衬线，在深色房梁、海水和草地上都可辨认。
  function trace(x, y) {
    if (Math.abs(centerX - x) > width * .38 || Math.abs(centerY - y) > height * .31 ||
        (!portrait && x > endX - 24) || (portrait && y < endY + 36)) { hide(); return; }
    if (svg.style.display) svg.style.display = '';
    if (lastX === x && lastY === y) return;
    lastX = x; lastY = y;
    const small = width < 740, offset = small ? 14 : 28;
    const d = portrait ?
      `M${endX},${endY}h-${offset}V${y - Math.min(y - endY - 4, Math.abs(x - endX + offset) * .7)}L${x},${y}` :
      `M${endX},${endY}H${Math.max(x + 12, endX - Math.max(offset, (endX - x) * .63))}L${x},${y}`;
    light.setAttribute('d', d); ink.setAttribute('d', d);
    dot.setAttribute('cx', x); dot.setAttribute('cy', y);
    dot.setAttribute('r', small ? 4 : 5);
  }
  return { measure, trace, hide };
}
