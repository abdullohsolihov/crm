import { MailerModule } from "@nestjs-modules/mailer"
import { Global,Module } from "@nestjs/common";
import { join } from "path";
import { HandlebarsAdapter } from "@nestjs-modules/mailer/adapters/handlebars.adapter.js"
import strict from "assert/strict";
import { EmailService } from "./email.service.js";

@Global()
@Module({
    imports: [
        MailerModule.forRoot({
            transport: {
                service: "gmail",
                auth: {
                    user: "fozilovich1997@gmail.com",
                    pass: "neormzagwnnfydxm"
                }
            },
            defaults: {
                from: "n30 <fozilovich1997@gmail.com>"
            },
            template: {
                dir: join(process.cwd(), "src", "templates"),
                adapter: new HandlebarsAdapter(),
                options: {
                    strict: true
                }
            }
        })
    ],
    providers:[EmailService],
    exports:[EmailService]
})

export class EmailModule{}