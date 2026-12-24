const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"school-reading-list",run:async(page,downloadFile)=>{await page.getByLabel('Cafe stories').check();await page.locator('#filter').selectOption('Read');assert.equal(await page.locator('#books label').count(),1);assert.equal(await page.locator('#summary').textContent(),'1/4 READ');}};
