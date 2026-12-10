import { withNativeFederation, shareAll } from '@angular-architects/native-federation/config';

const shared = shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' });
const skip = [
  '@dandy1103/ui/document-preview',
  'rxjs/ajax',
  'rxjs/fetch',
  'rxjs/testing',
  'rxjs/webSocket',
];

export default withNativeFederation({
  name: 'noah-hrm',
  exposes: { './routes': './src/app/app.routes.ts' },
  shared,
  skip,
});
