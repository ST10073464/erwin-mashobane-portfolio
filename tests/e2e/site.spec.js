const { test, expect } = require('@playwright/test');

test('main page content, navigation, CV and portfolio links are available', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Matsopola Erwin|Developer Journey/i);
  await expect(page.locator('h1')).toBeVisible();
  for (const id of ['journey','learning','skills','projects','experience','contact']) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('nav[aria-label="Main navigation"] a[href="studio.html"]')).toHaveCount(1);
  if (page.viewportSize().width <= 700) {
    await expect(page.locator('.menu-toggle')).toBeVisible();
    await page.locator('.menu-toggle').click();
    await expect(page.locator('#main-nav')).toHaveClass(/open/);
    await expect(page.locator('#main-nav a[href="studio.html"]')).toBeVisible();
  }
  const cv=await request.get('/assets/documents/Matsopola-Erwin-Mashobane-CV.pdf');
  expect(cv.ok()).toBeTruthy();
  await expect(page.locator('a[href*="Matsopola-Erwin-Mashobane-CV.pdf"]').first()).toHaveAttribute('href',/Matsopola-Erwin-Mashobane-CV\.pdf/);
});

test('studio presents the featured projects, portfolio ownership and guide project', async ({ page }) => {
  await page.goto('/studio.html');
  await expect(page.getByRole('heading', { name: /MY PROJECT STUDIO/i })).toBeVisible();
  for (const title of ['RaceDay Event Management System','StudyTrack','LifeSync','Developer Journey','Erwin’s Guide Chatbot']) await expect(page.getByRole('heading',{name:title,exact:true})).toBeVisible();
  await expect(page.getByText(/I designed and built this website/i)).toBeVisible();
  await expect(page.getByText(/hardcoded.*paid API/i)).toBeVisible();
  await expect(page.getByRole('link',{name:/Open Working Prototype/})).toHaveAttribute('href','https://st10073464.github.io/StudyTrack-HCIN6222/');
});

test('main and Studio chatbot give page-specific suggestions and distinct answers', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  await page.getByRole('button',{name:'View suggested questions'}).click();
  await expect(page.getByRole('button',{name:/Who is Erwin/})).toBeVisible();
  await page.getByRole('button',{name:/What skills and experience does Erwin have/}).click();
  await expect(page.getByText(/HTML, CSS and JavaScript/)).toBeVisible();
  await page.goto('/studio.html');
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  await page.getByRole('button',{name:'View suggested questions'}).click();
  await expect(page.getByRole('button',{name:/Tell me about LifeSync/})).toBeVisible();
  await page.getByRole('button',{name:/Tell me about LifeSync/}).click();
  await expect(page.getByText(/Android lifestyle app/)).toBeVisible();
});

test('chat launcher hides while open, minimizes with an active indicator, and clear resets history', async ({ page }) => {
  await page.goto('/studio.html');
  const launcher=page.locator('.guide-launcher');
  await launcher.click();
  await expect(launcher).toBeHidden();
  await page.getByRole('button',{name:'View suggested questions'}).click();
  await page.getByRole('button',{name:/What projects has Erwin built and tested/}).click();
  await expect(page.locator('.guide-messages').getByText(/RaceDay/)).toBeVisible();
  await page.getByRole('button',{name:'Minimize chat'}).click();
  await expect(launcher).toBeVisible();
  await expect(launcher).toHaveAttribute('aria-label',/chat in progress/i);
  await launcher.click();
  await page.getByRole('button',{name:'Clear chat'}).click();
  await expect(page.getByText(/Welcome to Erwin’s Studio/)).toBeVisible();
  await expect(page.locator('.guide-messages').getByText(/What projects has Erwin built and tested/)).toHaveCount(0);
});

test('chat survives a refresh in the same tab and starts fresh in a new tab', async ({ page, context }) => {
  await page.goto('/studio.html');
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  await page.getByRole('button',{name:'View suggested questions'}).click();
  await page.getByRole('button',{name:/Tell me about LifeSync/}).click();
  await expect(page.getByText(/Android lifestyle app/)).toBeVisible();
  await page.reload();
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  await expect(page.getByText(/Android lifestyle app/)).toBeVisible();
  const fresh=await context.newPage();
  await fresh.goto('/studio.html');
  await fresh.getByRole('button',{name:/Erwin’s Guide/}).click();
  await expect(fresh.getByText(/Welcome to Erwin’s Studio/)).toBeVisible();
  await expect(fresh.getByText(/Android lifestyle app/)).toHaveCount(0);
});

test('back-to-top remains visible and outside the open chat panel after scrolling', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  const back=page.locator('#backToTop');
  await expect(back).toHaveClass(/show/);
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  await expect(back).toBeVisible();
  const backBox=await back.boundingBox();
  const chatBox=await page.locator('.guide-panel').boundingBox();
  const isAbove=backBox.y+backBox.height<=chatBox.y+1;
  const isBelow=backBox.y>=chatBox.y+chatBox.height-1;
  expect(isAbove||isBelow,'back-to-top overlaps the open chat panel').toBeTruthy();
});

test('site layouts do not overflow horizontally at the configured viewport', async ({ page }) => {
  for (const route of ['/','/studio.html']) {
    await page.goto(route);
    const dimensions=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
    expect(dimensions.scroll,`${route} overflows horizontally`).toBeLessThanOrEqual(dimensions.width+1);
  }
});

test('legacy freelance page redirects visitors to Studio', async ({ request }) => {
  const response=await request.get('/freelance.html');
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toMatch(/url=studio\.html/i);
});


test('primary pages have valid internal links, local assets and safe external tabs', async ({ page, request }) => {
  const checkedRoutes=new Set();
  for (const route of ['/','/studio.html']) {
    await page.goto(route);
    const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(link=>({href:link.getAttribute('href')||'',target:link.target,rel:link.rel})));
    for(const link of links){
      if(/^(mailto:|tel:|javascript:)/i.test(link.href))continue;
      const url=new URL(link.href,page.url());
      if(url.origin!==new URL(page.url()).origin){
        if(link.target==='_blank')expect(link.rel,`external tab ${link.href} must use noopener`).toMatch(/\bnoopener\b/);
        continue;
      }
      if(url.hash){
        const destination=url.pathname||'/';
        const cacheKey=destination+'#'+decodeURIComponent(url.hash.slice(1));
        if(checkedRoutes.has(cacheKey))continue;
        checkedRoutes.add(cacheKey);
        const response=await request.get(destination);
        expect(response.ok(),`missing internal page ${destination}`).toBeTruthy();
        const markup=await response.text();
        const id=decodeURIComponent(url.hash.slice(1));
        expect(markup.includes('id="'+id+'"')||markup.includes("id='"+id+"'"),`broken internal anchor ${link.href}`).toBeTruthy();
      }else if(/\.[a-z0-9]+(?:$|\?)/i.test(url.pathname)){
        const response=await request.get(url.pathname+url.search);
        expect(response.ok(),`missing local link target ${link.href}`).toBeTruthy();
      }
    }
    const assets=await page.locator('img[src]').evaluateAll(imgs=>imgs.map(img=>new URL(img.src,location.href).pathname));
    for(const asset of new Set(assets)){const response=await request.get(asset);expect(response.ok(),`missing local asset ${asset}`).toBeTruthy();}
    const missingAlt=await page.locator('img').evaluateAll(imgs=>imgs.filter(img=>!img.hasAttribute('alt')).map(img=>img.src));
    expect(missingAlt,`${route} contains images without alt text`).toEqual([]);
  }
});


test('chat can maximize and restore while keeping the back-to-top control visible', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  const panel=page.locator('.guide-panel');
  await page.getByRole('button',{name:'Maximize chat'}).click();
  await expect(panel).toHaveClass(/is-maximized/);
  const expanded=await panel.boundingBox();
  const viewport=page.viewportSize();
  if(viewport.width>700){
    expect(expanded.width).toBeGreaterThanOrEqual(viewport.width*0.48);
    expect(expanded.width).toBeLessThanOrEqual(viewport.width*0.51);
  }else{
    expect(expanded.width).toBe(viewport.width-20);
  }
  await expect(page.locator('#backToTop')).toBeVisible();
  await page.getByRole('button',{name:'Restore chat size'}).click();
  await expect(panel).not.toHaveClass(/is-maximized/);
});

test('prepared question buttons wrap without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  for(const route of ['/','/studio.html']){
    await page.goto(route);
    await page.getByRole('button',{name:/Erwin’s Guide/}).click();
    await page.getByRole('button',{name:'View suggested questions'}).click();
    const suggestions=page.locator('.guide-suggestions');
    const metrics=await suggestions.evaluate(el=>({client:el.clientWidth,scroll:el.scrollWidth,buttons:el.children.length}));
    expect(metrics.buttons).toBeGreaterThanOrEqual(5);
    expect(metrics.scroll).toBeLessThanOrEqual(metrics.client+1);
  }
});


test('chat and page navigation fit short laptop viewports', async ({ page }) => {
  for(const viewport of [{width:1280,height:700},{width:1024,height:768}]){
    await page.setViewportSize(viewport);
    for(const route of ['/','/studio.html']){
      await page.goto(route);
      const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
      expect(documentWidth,`${route} has horizontal overflow at ${viewport.width}px`).toBeLessThanOrEqual(viewport.width+1);
      await page.getByRole('button',{name:/Erwin’s Guide/}).click();
      const header=await page.locator('.site-header').boundingBox();
      const panel=await page.locator('.guide-panel').boundingBox();
      expect(panel.y,`${route} chat is clipped above the viewport at ${viewport.height}px`).toBeGreaterThanOrEqual(header.y+header.height);
      expect(panel.y+panel.height).toBeLessThanOrEqual(viewport.height-130);
      await page.getByRole('button',{name:'Maximize chat'}).click();
      const expanded=await page.locator('.guide-panel').boundingBox();
      expect(expanded.y).toBeGreaterThanOrEqual(header.y+header.height);
      expect(expanded.y+expanded.height).toBeLessThanOrEqual(viewport.height-130);
    }
  }
});


test('mobile guide launcher and compact chat stay clear of the bottom navigation', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const nav=await page.locator('.mobile-app-nav').boundingBox();
  const launcher=page.locator('.guide-launcher');
  const launcherBox=await launcher.boundingBox();
  expect(launcherBox.y+launcherBox.height).toBeLessThanOrEqual(nav.y);
  await launcher.click();
  const panel=await page.locator('.guide-panel').boundingBox();
  expect(panel.height).toBeLessThanOrEqual(480);
  expect(panel.y+panel.height).toBeLessThanOrEqual(nav.y);
});


test('suggested questions hide during conversation and can be reopened', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button',{name:/Erwin’s Guide/}).click();
  const toggle=page.getByRole('button',{name:'View suggested questions'});
  await expect(toggle).toBeVisible();
  await expect(page.locator('.guide-suggestions')).toBeHidden();
  await toggle.click();
  await page.getByRole('button',{name:/Who is Erwin/}).click();
  await expect(page.locator('.guide-suggestions')).toBeHidden();
  await expect(page.getByRole('button',{name:'View suggested questions'})).toBeVisible();
  await page.getByRole('button',{name:'View suggested questions'}).click();
  await expect(page.getByRole('button',{name:/What is Erwin learning/})).toBeVisible();
});
