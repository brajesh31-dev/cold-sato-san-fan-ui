const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"counter-tickets",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#item').selectOption('Cake');await page.locator('#add').click();await page.locator('#done').click();assert.match(await page.locator('#tickets .row').first().textContent(),/Cake/);await page.locator('#undo').click();assert.match(await page.locator('#tickets .row').first().textContent(),/Tea/);}};
