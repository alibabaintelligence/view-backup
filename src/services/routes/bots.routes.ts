import { ENDPOINT, ENDPOINT_RESPONSE, ENDPOINT_RESPONSE_DATA } from "@/shared/interfaces/endpoints.interfaces";
import axios from "../index";
import { getCookie } from "@/shared/utils/token";
import { DEBUG } from "@/config/rules";
import {
    IMsg
} from "@/shared/interfaces/bots.interfaces";
import { BASE_ROUTE_FATAL_RESPONSE, NO_INTERNET } from "@/shared/toastr/base.toastr";
import { CONSOLE } from "@/logger/console";
import { FROM_PHONE, TO_PHONE } from "@/config/rules";
import { ILog } from "@/shared/interfaces/logs.interfaces";

export interface ISendAMessageBody {
    text: {
        body: string;
    };
}
export interface ISendAMessageBodyExtended extends ISendAMessageBody {
    type: "text",
    id: string,
    timestamp: "",
    from: string,
    to: string,
}
export interface ISendAMessageData {
    msg: IMsg
}

export const sendAMessageEndpoint: ENDPOINT<ISendAMessageBody, null, ISendAMessageData | null> = (params) => {
    const id = "sendAMessageEndpoint";

    return async () => {
        let res: ENDPOINT_RESPONSE<ISendAMessageData | null> = [null, null, id, -1, []];
        try {
            if (!params) {
                const error: Error = new Error(BASE_ROUTE_FATAL_RESPONSE);
                res = [null, error, id, -1, []];
                return res;
            }
            const { body } = params;

            if (!body) {
                const error: Error = new Error(BASE_ROUTE_FATAL_RESPONSE);
                res = [null, error, id, -1, []];
                return res;
            }

            const completeBody: ISendAMessageBodyExtended = {
                ...body,
                from: FROM_PHONE,
                to: TO_PHONE,
                type: "text",
                id: "1234567890",
                timestamp: "",
            }

            const axiosRes = await axios.post(`/new-msg`, completeBody, {
                headers: {
                    'X-CSRF-TOKEN': getCookie('csrf_access_token')
                }
            });
            const responseData: ENDPOINT_RESPONSE_DATA = axiosRes.data;
            const logs: ILog[] = responseData.logs;

            const status: number = axiosRes.status;

            // todo status de HTTP mayor a 299 es Error
            if (axiosRes.status > 299) {
                const error: Error = new Error(responseData.msg);
                if (DEBUG) {
                    CONSOLE.error(error, id);
                }
                res = [null, error, id, status, logs];
                return res;
            }

            const data: ISendAMessageData = responseData.data;

            res = [data, null, id, status, logs];
            return res;
        } catch (e: any) {
            CONSOLE.error(e, id);
            const error: Error = new Error(NO_INTERNET);
            res = [null, error, id, -1, []];
            return res;
        }
    }
};
