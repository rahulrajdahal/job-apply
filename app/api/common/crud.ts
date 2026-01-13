import { Job } from "@/generated/prisma/client";
import { CreateJobDTO, PatchJobDTO } from "../jobs/dto";

export interface CRUD {
  create: (data: CreateJobDTO) => Promise<string>;
  getAll: (limit: number, offset: number) => Promise<Job[]>;
  getById: (id: string) => Promise<Job>;
  patchById: (id: string, data: PatchJobDTO) => Promise<Job>;
  putId: (id: string, data: CreateJobDTO) => Promise<Job>;
  deleteById: (id: string) => Promise<Job>;
}
