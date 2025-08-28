import { defineFunction } from '@aws-amplify/backend';
export const incrementScanFunction = defineFunction({
    name: 'increment-scan',
    runtime: 20,
    timeoutSeconds: 30,
    memoryMB: 512
});
