const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"menu-poster",run:async(page,downloadFile)=>{await page.locator('#title').fill('Berry Afternoon');await page.locator('#theme').selectOption('Pink');assert.equal(await page.locator('#title-out').textContent(),'Berry Afternoon');assert.equal(await page.locator('#poster').getAttribute('data-theme'),'Pink');}};
