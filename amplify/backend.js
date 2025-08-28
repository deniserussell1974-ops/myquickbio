import { defineBackend } from '@aws-amplify/backend';
import { data } from './data/resource';
import { createBioFunction } from './functions/create-bio/resource';
import { incrementScanFunction } from './functions/increment-scan/resource';
/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = defineBackend({
    data,
    createBioFunction,
    incrementScanFunction
});
