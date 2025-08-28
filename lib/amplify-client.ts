import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../amplify/data/resource';

export const client = generateClient<Schema>();

export async function createBio(bioText: string) {
  try {
    const result = await client.mutations.createCustomBio({
      bioText
    });
    
    if (result.data) {
      return {
        success: result.data.success,
        id: result.data.id,
        url: result.data.url
      };
    }
    
    return {
      success: false,
      error: 'Failed to create bio'
    };
  } catch (error) {
    console.error('Error creating bio:', error);
    return {
      success: false,
      error: 'Failed to create bio'
    };
  }
}

export async function getBio(id: string) {
  try {
    const result = await client.models.Bio.get({ id });
    
    if (result.data) {
      // Also increment scan count
      await client.mutations.incrementBioScan({ id });
      
      return {
        success: true,
        bio: result.data.bioText,
        scanCount: result.data.scanCount
      };
    }
    
    return {
      success: false,
      error: 'Bio not found'
    };
  } catch (error) {
    console.error('Error getting bio:', error);
    return {
      success: false,
      error: 'Bio not found'
    };
  }
}