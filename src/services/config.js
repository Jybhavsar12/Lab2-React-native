export const AppConfig = {
  apiBaseUrl: __DEV__ 
    ? 'http://localhost:3000' 
    : 'https://jsonplaceholder.typicode.com',
  appName: 'CPAN 213 App',
  debugMode: __DEV__,
  version: '1.0.0',
  logLevel: __DEV__ ? 'debug' : 'error',
};

export default AppConfig;
