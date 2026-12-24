const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"menu-filter",run:async(page,downloadFile)=>{await page.locator('#cat').selectOption('Pastry');assert.equal(await page.locator('#summary').textContent(),'2 ITEMS');await page.locator('#search').fill('tart');assert.equal(await page.locator('#summary').textContent(),'1 ITEMS');}};
