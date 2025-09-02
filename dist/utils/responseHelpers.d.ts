import { Request, Response } from 'express';
import { ApiResponse, PaginatedResponse } from '../types';
export declare const createSuccessResponse: <T>(data: T, message?: string) => ApiResponse<T>;
export declare const createErrorResponse: (error: string, statusCode?: number) => ApiResponse<never>;
export declare const createPaginatedResponse: <T>(data: T[], page: number, limit: number, total: number) => PaginatedResponse<T>;
export declare const sendSuccessResponse: <T>(res: Response, data: T, message?: string, statusCode?: number) => void;
export declare const sendErrorResponse: (res: Response, error: string, statusCode?: number) => void;
export declare const sendPaginatedResponse: <T>(res: Response, data: T[], page: number, limit: number, total: number, statusCode?: number) => void;
export declare const asyncHandler: (fn: (req: Request, res: Response, next: any) => Promise<any>) => (req: Request, res: Response, next: any) => void;
export declare const validateRequiredFields: (body: any, requiredFields: string[]) => {
    isValid: boolean;
    missingFields: string[];
};
export declare const generateId: () => string;
export declare const formatDate: (date: Date) => string;
//# sourceMappingURL=responseHelpers.d.ts.map