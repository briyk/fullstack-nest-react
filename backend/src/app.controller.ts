import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({
    status: 200,
    description: 'Application is healthy',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Welcome to EasyGenerator API' },
        status: { type: 'string', example: 'healthy' },
        timestamp: { type: 'string', format: 'date-time' },
      },
    },
  })
  getHello(): { message: string; status: string; timestamp: string } {
    return {
      message: 'Welcome to EasyGenerator API',
      status: 'healthy',
      timestamp: new Date().toISOString(),
    };
  }
}
