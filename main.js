// The desktop shell: one window that shows the editor
const {app, BrowserWindow, Menu, dialog, shell} = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({width: 1360, height: 860, minWidth: 700, minHeight: 500, backgroundColor: "#242426", title: "Creative Mode"});
  win.loadFile(path.join(__dirname, "index.html"));
  // The editor asks before closing with unsaved work, so show that question
  win.webContents.on("will-prevent-unload", event => {
    const choice = dialog.showMessageBoxSync(win, {type: "warning", buttons: ["Cancel", "Close anyway"], defaultId: 0, cancelId: 0,
      message: "Close without saving?", detail: "Changes you have not saved will be lost."});
    if (choice === 1) event.preventDefault();
  });
  win.webContents.setWindowOpenHandler(({url}) => { if (url.startsWith("https://")) shell.openExternal(url); return {action: "deny"}; });
}

app.whenReady().then(() => {
  // A small Mac menu. The editor has its own menus, so no Reload or browser items here
  Menu.setApplicationMenu(Menu.buildFromTemplate([{role: "appMenu"}, {role: "editMenu"}, {role: "windowMenu"}]));
  createWindow();
  app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on("window-all-closed", () => app.quit());
