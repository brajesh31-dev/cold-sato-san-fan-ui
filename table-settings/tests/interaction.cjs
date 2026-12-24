const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"table-settings",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Place 1 empty'}).press('Enter');await page.locator('#setting').selectOption('2');await page.getByRole('button',{name:'Place 3 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/4 SET');}};
