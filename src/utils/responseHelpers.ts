import { Request, Response } from 'express';
import { ApiResponse, PaginatedResponse } from '../types';

/**
 * Creates a standardized success response
 */
export const createSuccessResponse = <T>(
  data: T,
  message?: string
): ApiResponse<T> => ({
  success: true,
  data,
  message,
  timestamp: new Date().toISOString()
});

/**
 * Creates a standardized error response
 */
export const createErrorResponse = (
  error: string,
  statusCode: number = 500
): ApiResponse<never> => ({
  success: false,
  error,
  timestamp: new Date().toISOString()
});

/**
 * Creates a paginated response
 */
export const createPaginatedResponse = <T>(
  data: T[],
  page: number,
  limit: number,
  total: number
): PaginatedResponse<T> => ({
  success: true,
  data,
  timestamp: new Date().toISOString(),
  pagination: {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  }
});

/**
 * Sends a success response
 */
export const sendSuccessResponse = <T>(
  res: Response,
  data: T,
  message?: string,
  statusCode: number = 200
): void => {
  res.status(statusCode).json(createSuccessResponse(data, message));
};

/**
 * Sends an error response
 */
export const sendErrorResponse = (
  res: Response,
  error: string,
  statusCode: number = 500
): void => {
  res.status(statusCode).json(createErrorResponse(error, statusCode));
};

/**
 * Sends a paginated response
 */
export const sendPaginatedResponse = <T>(
  res: Response,
  data: T[],
  page: number,
  limit: number,
  total: number,
  statusCode: number = 200
): void => {
  res.status(statusCode).json(createPaginatedResponse(data, page, limit, total));
};

/**
 * Async error handler wrapper for route handlers
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: any) => Promise<any>
) => {
  return (req: Request, res: Response, next: any) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Validates required fields in request body
 */
export const validateRequiredFields = (
  body: any,
  requiredFields: string[]
): { isValid: boolean; missingFields: string[] } => {
  const missingFields = requiredFields.filter(field => !body[field]);
  
  return {
    isValid: missingFields.length === 0,
    missingFields
  };
};

/**
 * Generates a random ID
 */
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

/**
 * Formats a date for display
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
