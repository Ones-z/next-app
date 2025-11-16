import type { Advisor } from "@/types/entity";

import client from "./client";

export enum AdvisorApi {
    List = "/advisor/gjgwy_position",
}

const queryAdvisors = (data: { uuid: string|undefined;recruitment_id: number,city: string }) =>
    client.post<{ code: number; data: Advisor[]; message: string }>({
        url: AdvisorApi.List,
        data,
    });
export default {
    queryAdvisors,
};
