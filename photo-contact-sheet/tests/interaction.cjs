const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"photo-contact-sheet",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Berry cake'}).click();await page.getByRole('button',{name:'Tea cup'}).click();await page.locator('#only').check();assert.equal(await page.locator('#proofs button').count(),2);assert.deepEqual(JSON.parse(await downloadFile('Export selection','photo-proofs.json')),['Berry cake','Tea cup']);}};
