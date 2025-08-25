import { Body, Controller, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { SendMailDto } from './dtos';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('/send')
  public async sendMail(@Body() body: SendMailDto) {
    return this.appService.sendMail(body);
  }
}
