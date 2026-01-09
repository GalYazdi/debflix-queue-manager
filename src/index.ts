import fastify from 'fastify';
import cors from "@fastify/cors";
import multipart from "@fastify/multipart"
import { jobsRoute } from './routes/jobsRoute';
import { config } from 'dotenv';
config()

const server = fastify({logger: true});

const start = async () => {
  try {
    await server.register(cors, { origin: process.env.DEBFLIX_URL ,credentials: true});

    server.register(multipart, {attachFieldsToBody: true})

    server.register(jobsRoute)

    server.listen({ port: 3001, host: '0.0.0.0' }, (err, address) => {
      if (err) {
        server.log.error(err);
        process.exit(1);
      }
      server.log.info(`Server listening at ${address}`);
    });
  } catch (error) {
    server.log.error('Failed to start server:');
    server.log.error(error);
    process.exit(1);
  }
};

start();

