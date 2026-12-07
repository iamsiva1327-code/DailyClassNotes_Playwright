import { LaunchBrowser } from "./launchBrowser";

class LaunchChrome extends LaunchBrowser{
launch(){
//console.log("Launch the chrome");
super.launch();
}
}

let chromeObj=new LaunchChrome();
chromeObj.launch();