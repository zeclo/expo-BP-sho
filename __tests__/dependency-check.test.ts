/**
 * @file __tests__/dependency-check.test.ts
 * @description
 * Expo Router Drawerなどを含む主要依存パッケージが
 * 正しくインストールされているかを検証するテスト。
 * Jest 実行時にモジュール解決ができない場合はテスト失敗となる。
 */

describe('Dependency check', () => {
  // DrawerやExpo Routerに必要な主要モジュール
  const requiredModules = [
    'expo',
    'expo-router',
    'nativewind',
    '@react-navigation/native',
    '@react-navigation/drawer',
    'react-native-reanimated',
    'react-native-gesture-handler',
    'react-native-screens',
    'react-native-safe-area-context',
  ];

  it('should have all required dependencies installed and resolvable', () => {
    const missingModules: string[] = [];

    for (const moduleName of requiredModules) {
      try {
        require.resolve(moduleName);
      } catch {
        missingModules.push(moduleName);
      }
    }

    if (missingModules.length > 0) {
      const message =
        '\n❌ Missing dependencies detected:\n' +
        missingModules.map((m) => `  - ${m}`).join('\n') +
        '\n\n💡 Run the following command to fix:\n' +
        `npm install ${missingModules.join(' ')}\n`;

      throw new Error(message);
    }
  });
});
