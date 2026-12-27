// Store build settings. A .js file because electron-builder does not fill in ${env.X} for the appx identity fields.
// The three values come from Partner Center (see README.md in this folder).
const need = (name) => {
  if (!process.env[name]) throw new Error(`${name} is not set. Copy it from Partner Center > Product identity.`);
  return process.env[name];
};

module.exports = {
  "appId": "com.felexuss.meet",
  "productName": "FELEX Connect",
  "copyright": "FELEX Universal Services LLC",
  "directories": {
    "output": "release-store",
    "buildResources": "build"
  },
  "files": [
    "src/**/*",
    "package.json"
  ],
  "publish": null,
  "win": {
    "target": [
      {
        "target": "appx",
        "arch": [
          "x64"
        ]
      }
    ],
    "icon": "build/icon.png",
    "artifactName": "FELEX-Connect-Store.${ext}"
  },
  "appx": {
    "identityName": need('STORE_IDENTITY_NAME'),
    "publisher": need('STORE_PUBLISHER'),
    "publisherDisplayName": need('STORE_PUBLISHER_DISPLAY_NAME'),
    "applicationId": "FELEXConnect",
    "displayName": "FELEX Connect",
    "languages": [
      "en-US"
    ],
    "backgroundColor": "#020617",
    "showNameOnTiles": false,
    // Without these, electron-builder says the app was tested on a 2016 build of Windows 10.
    "minVersion": "10.0.17763.0",
    "maxVersionTested": "10.0.26100.0"
  }
};
