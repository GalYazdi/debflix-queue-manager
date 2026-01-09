import { FastifyReply, FastifyRequest } from "fastify"
import { StatusCodes } from "http-status-codes"
import axios from "axios";
import {Multipart } from "@fastify/multipart";
import { config } from 'dotenv';
import { createEditUserJob } from "../DAL/jobsDAL"

config()

export interface ProfileImageProps {
    type: 'file';
    fieldname: string;
    filename: string;
    encoding: string;
    mimetype: string;
    toBuffer: () => Promise<Buffer>;
}

export const handleEditUserJob = async (request: FastifyRequest<{Body: Record<string, Multipart>}>, reply: FastifyReply) => {
    try{
        const firstName = (request.body["firstName"] as { value: string }).value;
        const lastName = (request.body["lastName"] as {value: string}).value;
        const birthDate = (request.body["birthDate"] as {value: Date}).value;
        const userId = (request.body["userId"] as {value: string}).value
        const profileImage = await (request.body[`profileImage`] as ProfileImageProps)

        const token = request.headers.cookie?.split(`token=`)[1]
        await axios.get(process.env.VERIFY_USER!, {params: {token}})
        
        const job = await createEditUserJob({firstName, lastName, birthDate, profileImage, userId})
        return reply.status(StatusCodes.OK).send(`job added successfully, ${job}`)
    }
    catch(error){
        console.error(error)
        return reply.status(StatusCodes.BAD_REQUEST).send({message: error})
    }
}