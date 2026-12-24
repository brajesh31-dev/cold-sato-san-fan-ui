const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-lighting",run:async(page,downloadFile)=>{await page.locator('#bright').fill('125');await page.locator('#warm').fill('30');assert.equal(await page.locator('#preview').evaluate(e=>e.style.filter),'brightness(125%) sepia(30%)');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'100% BRIGHT · 0% WARM');}};
