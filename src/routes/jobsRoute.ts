import fastify, { FastifyInstance } from "fastify";
import { handleEditUserJob } from "../BL/jobsBL";

export const jobsRoute = (fastify: FastifyInstance) => {  
    fastify.post("/editUser", handleEditUserJob)
}