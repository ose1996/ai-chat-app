import Fastify from 'fastify';
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";

const fastify = Fastify({ logger: true });
const client = new BedrockRuntimeClient({ region: "us-east-2" });

fastify.post('/chat', async (request, reply) => {
    const { message } = request.body;

    try {
        const response = await client.send(new ConverseCommand({
            modelId: "us.anthropic.claude-haiku-4-5-20251001-v1:0",
            messages: [
                {
                    role: "user",
                    content: [{ text: message }]
                }
            ]
        }));

        return { reply: response.output.message.content[0].text };
    } catch (err) {
        console.error(err);
        reply.status(500).send({ error: 'Bedrock request failed' });
    }
});

try {
    await fastify.listen({ port: 3000, host: 'localhost' });
} catch (err) {
    fastify.log.error(err);
    process.exit(1);
}
