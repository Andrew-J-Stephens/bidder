"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDate = exports.generateId = exports.validateRequiredFields = exports.asyncHandler = exports.sendPaginatedResponse = exports.sendErrorResponse = exports.sendSuccessResponse = exports.createPaginatedResponse = exports.createErrorResponse = exports.createSuccessResponse = void 0;
const createSuccessResponse = (data, message) => ({
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
});
exports.createSuccessResponse = createSuccessResponse;
const createErrorResponse = (error, statusCode = 500) => ({
    success: false,
    error,
    timestamp: new Date().toISOString()
});
exports.createErrorResponse = createErrorResponse;
const createPaginatedResponse = (data, page, limit, total) => ({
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
exports.createPaginatedResponse = createPaginatedResponse;
const sendSuccessResponse = (res, data, message, statusCode = 200) => {
    res.status(statusCode).json((0, exports.createSuccessResponse)(data, message));
};
exports.sendSuccessResponse = sendSuccessResponse;
const sendErrorResponse = (res, error, statusCode = 500) => {
    res.status(statusCode).json((0, exports.createErrorResponse)(error, statusCode));
};
exports.sendErrorResponse = sendErrorResponse;
const sendPaginatedResponse = (res, data, page, limit, total, statusCode = 200) => {
    res.status(statusCode).json((0, exports.createPaginatedResponse)(data, page, limit, total));
};
exports.sendPaginatedResponse = sendPaginatedResponse;
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
const validateRequiredFields = (body, requiredFields) => {
    const missingFields = requiredFields.filter(field => !body[field]);
    return {
        isValid: missingFields.length === 0,
        missingFields
    };
};
exports.validateRequiredFields = validateRequiredFields;
const generateId = () => {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};
exports.generateId = generateId;
const formatDate = (date) => {
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};
exports.formatDate = formatDate;
//# sourceMappingURL=responseHelpers.js.map