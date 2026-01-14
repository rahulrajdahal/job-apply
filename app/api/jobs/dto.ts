import { Job } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { CRUD } from "../common/crud";

export type CreateJobDTO = Omit<Job, "createdAt" | "updatedAt" | "id">;
export type PatchJobDTO = Partial<CreateJobDTO>;

class JobsDto implements CRUD {
  create = async (data: CreateJobDTO) => {
    const job = await prisma.job.create({ data });
    return job.id;
  };

  getAll = async (limit: number, offset: number) => {
    const jobs = await prisma.job.findMany({ take: limit, skip: offset });
    return jobs;
  };

  getById = async (id: string) => {
    const job = await prisma.job.findUnique({ where: { id } });

    if (!job) {
      throw new Error("Job not found!");
    }
    return job;
  };

  patchById = async (id: string, data: PatchJobDTO) => {
    return await prisma.job.update({ where: { id }, data });
  };

  putId = async (id: string, data: CreateJobDTO) => {
    return await prisma.job.update({ where: { id }, data });
  };

  deleteById = async (id: string) => {
    return await prisma.job.delete({ where: { id } });
  };
}

export default new JobsDto();
