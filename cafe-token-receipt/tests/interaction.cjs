const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"cafe-token-receipt",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#total').textContent(),'4 tokens');assert.equal(JSON.parse(await downloadFile('Export receipt','cafe-receipt.json'))[0].count,2);await page.getByRole('button',{name:'Remove one Tea'}).click();assert.equal(await page.locator('#total').textContent(),'2 tokens');}};
