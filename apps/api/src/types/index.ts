export interface TRPCResponse {
  message?: string
  error?: string | Record<string, unknown> | unknown
  data?: any
  status: number
}