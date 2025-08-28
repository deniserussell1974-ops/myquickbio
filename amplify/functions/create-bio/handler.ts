import type { Schema } from '../../data/resource';

export const handler = async (event: any, context: any) => {
  const { bioText } = event.arguments;
  
  // For now, generate a simple ID
  const bioId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  
  // In production, this would save to DynamoDB
  console.log('Creating bio:', { bioId, bioText });
  
  return {
    id: bioId,
    url: `myquickbio.me/bio/${bioId}`,
    success: true
  };
};