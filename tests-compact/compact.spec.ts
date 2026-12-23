import { test, expect } from '../tests/fixtures';

test('compact home and real catalog retain navigation, search and tag filters', async ({page},testInfo) => {
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  for (const width of [390,1280]) {
    await page.setViewportSize({width,height:900});
    await page.goto('/');
    await expect(page.locator('body')).toHaveClass(/hm-compact/);
    await expect(page.getByRole('heading',{name:'Find your next novel'})).toBeVisible();
    await expect(page.locator('#continue-section')).toBeAttached();
    await expect(page.locator('.compact-book')).toHaveCount(2);
    const intro=await page.locator('.compact-intro').boundingBox();
    expect(intro!.height).toBeLessThan(width===390?410:300);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.screenshot({path:testInfo.outputPath('hunmeng-compact-home-'+width+'.png'),fullPage:true,animations:'disabled'});
    await page.locator('#compact-home-search').fill('lighthouse');
    await page.locator('.compact-search button').click();
    await expect(page).toHaveURL(/\/catalog\/\?search=lighthouse/);
    await expect(page.locator('#result-count')).toHaveText('Novels found: 1');
    await page.getByRole('button',{name:'Reset filters'}).click();
    await expect(page.locator('#result-count')).toHaveText('Novels found: 2');
    const filters=page.locator('#catalog-options');
    if (!(await filters.evaluate(el=>(el as HTMLDetailsElement).open))) await filters.locator(':scope > summary').click();
    const tags=page.locator('.tag-filters');
    if (!(await tags.evaluate(el=>(el as HTMLDetailsElement).open))) await tags.locator(':scope > summary').click();
    await expect(page.locator('#catalog-tag-availability')).toHaveValue('available');
    await expect(page.locator('[data-tag-count="0"]:visible')).toHaveCount(0);
    await page.locator('[name=include][value="Sea"]').check();
    await expect(page.locator('#result-count')).toHaveText('Novels found: 1');
    await page.getByRole('button',{name:'Reset filters'}).click();
    await expect(page.locator('#result-count')).toHaveText('Novels found: 2');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
    await page.screenshot({path:testInfo.outputPath('hunmeng-compact-catalog-'+width+'.png'),fullPage:true,animations:'disabled'});
  }
  expect(errors).toEqual([]);
});

test('one shared site header and theme tokens span public, account, studio, admin and reader pages', async({page},testInfo)=>{
  const pages=['/','/catalog/','/novel/khranitel-mayaka/','/library/','/account/','/studio/','/news/','/genres/','/tags/','/authors/','/updates/','/about/','/rights/','/admin/login/'];
  for(const width of [390,1280]){
    await page.setViewportSize({width,height:844});
    for(const path of pages){
      await page.goto(path);
      await expect(page.locator('body'),path).toHaveClass(/hm-compact/);
      await expect(page.locator('.site-header'),path).toBeVisible();
      const header=await page.locator('.site-header').boundingBox();
      expect(header!.height,path).toBeLessThan(85);
      await expect(page.locator('main#main'),path).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path).toBe(true);
      if(width===390){
        await expect(page.locator('.v3-mobile-menu'),path).toBeVisible();
        await expect(page.locator('.header-inner>nav'),path).toBeHidden();
      }else{
        await expect(page.locator('.header-inner>nav'),path).toBeVisible();
      }
    }
  }
  await page.goto('/novel/khranitel-mayaka/glava-1/');
  await expect(page.locator('body')).toHaveClass(/hm-compact/);
  await expect(page.locator('#chapter-text')).toBeVisible();
  await expect(page.locator('.reader-header')).toBeVisible();
  await page.screenshot({path:testInfo.outputPath('hunmeng-compact-reader.png'),fullPage:true,animations:'disabled'});
  await page.goto('/catalog/');
  await page.locator('html').evaluate(el=>el.setAttribute('data-theme','dark'));
  const bg=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
  expect(bg).toBe('rgb(23, 27, 32)');
  await page.screenshot({path:testInfo.outputPath('hunmeng-compact-dark-catalog.png'),fullPage:true,animations:'disabled'});
});

test('shared header remains contrast-safe on home and catalog in all themes', async ({page}) => {
  for (const width of [390,1280]) {
    await page.setViewportSize({width,height:844});
    for (const path of ['/', '/catalog/']) {
      await page.goto(path);
      for (const theme of ['system','light','dark','sepia']) {
        await page.locator('html').evaluate((el,value)=>el.setAttribute('data-theme',value),theme);
        const header = await page.locator('.site-header').evaluate(el=>({
          actual:getComputedStyle(el).backgroundColor,
          theme:getComputedStyle(el).getPropertyValue('--hm-header').trim(),
          brand:getComputedStyle(el.querySelector('.brand-title')!).color,
          actions:[...el.querySelectorAll('.header-icon-button')].map(btn=>getComputedStyle(btn).color),
        }));
        const expected = header.theme === '#151a20' ? 'rgb(21, 26, 32)' : 'rgb(32, 40, 46)';
        expect(header.actual, path+' '+theme+' '+width).toBe(expected);
        expect(header.brand).toBe('rgb(244, 247, 248)');
        expect(header.actions.length).toBeGreaterThan(0);
        for (const color of header.actions) expect(color).toBe('rgb(227, 233, 238)');
      }
    }
  }
});

test('ten curated modern novel references link out and never present local chapters', async ({page})=>{
  const {externalNovels}=await import('../src/data/external-novels');
  const added=externalNovels.filter(n=>n.addedAt==='2026-12-23');
  expect(added).toHaveLength(10);
  expect(new Set(externalNovels.map(n=>n.externalId)).size).toBe(externalNovels.length);
  for (const novel of added) {
    await page.goto('/sources/'+novel.slug+'/');
    await expect(page.getByRole('heading',{level:1})).toHaveText(novel.title);
    await expect(page.locator('.external-novel-author')).toContainText(novel.author);
    await expect(page.getByRole('link',{name:'Read on WTR-Lab'})).toHaveAttribute('href',novel.sourceUrl);
    const original=page.getByRole('link',{name:'Chinese original'});
    if (novel.originalUrl) await expect(original).toHaveAttribute('href',novel.originalUrl);
    else await expect(original).toHaveCount(0);
    await expect(page.locator('.external-novel-copy')).toContainText('publication rights remain unverified');
    await expect(page.locator('.chapter-list, [data-continue]')).toHaveCount(0);
  }
});
