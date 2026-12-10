const { app, BrowserWindow } = require('electron');

process.env.PORT = '0';
const { server } = require('./main.js');

function openGame() {
    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('The game server did not start on a TCP port.');
    }

    const window = new BrowserWindow({
        width: 450,
        height: 500,
        autoHideMenuBar: true
    });

    window.loadURL(`http://127.0.0.1:${address.port}`).catch(error => {
        console.error('Failed to open the game window:', error);
        app.quit();
    });
}

server.once('listening', () => {
    app.whenReady().then(openGame);
});

server.on('error', error => {
    console.error('Failed to start the game server:', error);
    app.quit();
});

app.on('window-all-closed', () => {
    server.close();
    app.quit();
});
