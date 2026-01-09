import { Queue } from 'bullmq';
import { connection } from '../redis/connectToRedis';
import { config } from 'dotenv';
import {UserQueueData} from "@debflix/schema"
import { ProfileImageProps } from '../BL/jobsBL';
config()

type userProps = UserQueueData & {
    userId: string
    profileImage: ProfileImageProps
}

type JobData = Omit<userProps, 'profileImage'> & {
    profileImage?: Buffer;
  }

export const createEditUserJob = async ({firstName, lastName, birthDate, profileImage, userId}: userProps) => {
    const queue = new Queue(process.env.QUEUE_NAME!, {connection})
    const jobData: JobData = {
        firstName: firstName,
        lastName: lastName,
        birthDate: birthDate,
        userId: userId,
    }

    if (profileImage) {
        jobData.profileImage = await profileImage.toBuffer()
    }

    const job = await queue.add(`userData`, {
        jobData
    });

    console.log(`added Job ${job.id}`)
    return job
}