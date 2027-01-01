import { TextDecoder, TextEncoder } from 'node:util';

import { setupZoneTestEnv } from 'jest-preset-angular/setup-env/zone';
import { ngMocks } from 'ng-mocks';

setupZoneTestEnv({ teardown: { destroyAfterEach: false } });

// eslint-disable-next-line @typescript-eslint/naming-convention
Object.assign(global, { TextDecoder, TextEncoder });

ngMocks.autoSpy('jest');
