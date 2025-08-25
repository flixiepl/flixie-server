import {
  Injectable,
  InternalServerErrorException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailParams, MailerSend, Recipient, Sender } from 'mailersend';
import { SendMailDto } from './dtos';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  private mailerSend: MailerSend;
  private sentFrom: Sender;
  private recipients: Recipient[];

  onModuleInit() {
    const SMTP_API_KEY = this.configService.get('SMTP_API_KEY') as string;
    const SENDER_EMAIL = this.configService.get('SENDER_EMAIL') as string;
    const RECEIVER_EMAIL = this.configService.get('RECEIVER_EMAIL') as string;

    try {
      this.mailerSend = new MailerSend({
        apiKey: SMTP_API_KEY,
      });
      this.sentFrom = new Sender(SENDER_EMAIL, 'FLIXIE');
      this.recipients = [new Recipient(RECEIVER_EMAIL)];
    } catch (err) {
      console.log(err);
    }
  }

  public async sendMail(data: SendMailDto) {
    try {
      const subject = 'Новая заявка от клиента';

      const htmlContent = `
      <p><strong>Имя:</strong> ${data.name}</p>
      <p><strong>Телефон:</strong> ${data.phone}</p>
      <p><strong>Описание:</strong> ${data.description}</p>
      <p><strong>Дата:</strong> ${new Date().toLocaleString('ru-RU')}</p>
    `;

      const emailParams = new EmailParams()
        .setFrom(this.sentFrom)
        .setTo(this.recipients)
        .setReplyTo(this.sentFrom)
        .setSubject(subject)
        .setHtml(htmlContent);

      await this.mailerSend.email.send(emailParams);
    } catch (err) {
      console.log(err);
      throw new InternalServerErrorException('Error while sending email');
    }
  }
}
