export const handler = async (event, context) => {
    const { id } = event.arguments;
    // In production, this would fetch and update from DynamoDB
    console.log('Incrementing scan count for bio:', id);
    // Return mock bio data
    return {
        id: id,
        bioText: 'Sample bio text',
        scanCount: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
};
