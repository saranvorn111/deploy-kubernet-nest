import { Injectable } from '@nestjs/common';

import axios, { AxiosResponse } from 'axios';

@Injectable()
export class ProxyService {
  async request<T = unknown>(
    method: string,
    url: string,
    data?: unknown,
    headers?: Record<string, string>,
  ): Promise<T> {
    const response: AxiosResponse<T> = await axios({
      method,
      url,
      data,
      headers,
    });

    return response.data;
  }
}
