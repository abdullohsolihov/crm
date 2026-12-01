import { Module } from "@nestjs/common";
import { SuperAdminSeeder } from "./seeder.js";

@Module({
    providers:[SuperAdminSeeder]
})

export class SeederModule {}