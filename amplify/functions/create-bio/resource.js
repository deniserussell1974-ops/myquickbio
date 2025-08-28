import { defineFunction } from '@aws-amplify/backend';
export const createBioFunction = defineFunction({
    name: 'create-bio',
    runtime: 20,
    timeoutSeconds: 30,
    memoryMB: 512
});
