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
