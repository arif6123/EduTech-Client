async page => {
  await page.setViewportSize({width:320,height:480});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/short-checkout.png'});
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Top-up Credits',exact:true}).click();
  await page.getByRole('button',{name:'Close credit top-up'}).focus();
  await page.keyboard.press('Shift+Tab');
  const focused = await page.evaluate(()=>({tag:document.activeElement?.tagName,text:document.activeElement?.textContent,inDialog:!!document.activeElement?.closest('[role=dialog]')}));
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/short-picker.png'});
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Toggle theme'}).click();
  await page.getByRole('button',{name:'Top-up Credits',exact:true}).click();
  await page.setViewportSize({width:1440,height:900});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/light-desktop.png'});
  await page.setViewportSize({width:768,height:900});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/light-tablet.png'});
  await page.setViewportSize({width:375,height:812});
  await page.screenshot({path:'.tmp/credit-topup-functional-20261113/light-mobile.png'});
  return focused;
}
