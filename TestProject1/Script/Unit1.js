function foo()
{
  Project.Variables.Var1 = "foo"
  Project.Variables.Var2 = "foo"
}

function Test1()
{
  Browsers.Item(btChrome).Navigate("https://www.google.com/?zx=1756220481055&no_sw_cr=1");
  let browser = Aliases.browser;
  browser.BrowserWindow.Position(2260, 206, 968, 661);
  let textarea = browser.pageGoogle.formAiMode;
  let textarea2 = textarea.textareaSearch;
  textarea2.Click();
  textarea2.Keys("test");
  textarea.panelTest1test.Click();
  aqObject.CheckProperty(textarea2, "value", cmpEqual, "test1test");
}




function click_button()
{
 OCR.Recognize(Aliases.Orders.HwndSource_MainForm).BlockByText("Orders",spBottomMost).Click()
 
 Aliases.Orders.Refresh()
 obj = Aliases.Orders.HwndSource_PopupRoot.PopupRoot.Decorator.NonLogicalAdornerDecorator.MenuOrdersNew
 if(obj.Exists == true)
 {
  obj.Click() 
 }
 
}

function foo1(){
  var obj = Aliases.browser.pageGoogle
  foo2()
  Log.Message("Hello world")
  
}

function foo2(obj)
{
  
}