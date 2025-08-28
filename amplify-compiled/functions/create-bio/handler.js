"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event, context) => {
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
exports.handler = handler;
