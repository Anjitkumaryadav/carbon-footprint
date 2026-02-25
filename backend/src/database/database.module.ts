import { Module, Global } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Global()
@Module({
    imports: [
        MongooseModule.forRoot('mongodb+srv://carbon-footprint:carbon12345@cluster0.nr3swir.mongodb.net/?appName=Cluster0'),
    ],
    exports: [MongooseModule],
})
export class DatabaseModule { }
