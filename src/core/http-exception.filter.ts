import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
    UnauthorizedException,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: string | object = 'Internal server error';
        let code = 'UNEXPECTED_ERROR';

        if (exception instanceof HttpException) {

            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();
            if (typeof exceptionResponse === 'string') {
                message = exceptionResponse;
            } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
                message = (exceptionResponse as any).message || message;
                code = (exceptionResponse as any).code || (exceptionResponse as any).error || code; // Intenta obtener un código más específico
            }
        } else if (exception instanceof UnauthorizedException) {
            status = HttpStatus.UNAUTHORIZED;
            message = exception.message;
            code = 'UNAUTHORIZED';
        } else if (exception instanceof NotFoundException) {
            status = HttpStatus.NOT_FOUND;
            message = exception.message;
            code = 'USER_NOT_FOUND';
        }
        else if (exception instanceof BadRequestException) {
            status = HttpStatus.BAD_REQUEST;
            message = exception.message;
            code = 'USER_NOT_FOUND';
        }
        else if (exception instanceof Error) {
            // Para errores genéricos de JavaScript
            message = exception.message;
        }

        // Loguear el error
        this.logger.error(
            `HTTP Status: ${status} Error Message: ${JSON.stringify(message)} Path: ${request.url}`,
            exception instanceof Error ? exception.stack : undefined,
            'GlobalExceptionFilter',
        );


        const errorResponse = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
            errorCode: code,
            message: message,
        };

        response.status(status).json(errorResponse);
    }
}