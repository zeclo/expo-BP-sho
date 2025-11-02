import fs from 'fs';
import path from 'path';

// app.json の設定を読み込む
const appConfig = require('../app.json');

describe('Asset files existence test', () => {
  const baseDir = path.resolve(__dirname, '../');

  const assetsToCheck = [
    appConfig.expo.icon,
    appConfig.expo.splash.image,
    appConfig.expo.android.adaptiveIcon.foregroundImage,
    appConfig.expo.web.favicon,
  ];

  assetsToCheck.forEach((relativePath) => {
    it(`should confirm that ${relativePath} exists`, () => {
      const absolutePath = path.resolve(baseDir, relativePath);
      const fileExists = fs.existsSync(absolutePath);
      expect(fileExists).toBe(true);
    });
  });
});
