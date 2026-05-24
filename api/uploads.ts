import { request } from './request';

export interface PresignedUpload {
  objectKey: string;
  uploadUrl: string;
  publicUrl: string;
  method: 'PUT';
  headers: Record<string, string>;
  expiresIn: number;
}

export function createUploadPresign(input: {
  scope?: 'avatars' | 'agent-assets' | 'developer-assets';
  fileName: string;
  contentType: string;
}) {
  return request<PresignedUpload>({
    method: 'POST',
    path: '/api/v1/uploads/presign',
    body: input,
  });
}
