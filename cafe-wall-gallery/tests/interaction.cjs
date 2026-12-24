const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"cafe-wall-gallery",run:async(page,downloadFile)=>{await page.locator('#mat').selectOption('pink');await page.locator('#apply').click();assert.equal(await page.locator('#wall .wallprint').first().getAttribute('data-mat'),'pink');await page.locator('#swap').click();assert.equal(await page.locator('#wall .wallprint').nth(1).textContent(),'Print 1');}};
