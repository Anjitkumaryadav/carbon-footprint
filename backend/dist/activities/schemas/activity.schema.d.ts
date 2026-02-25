import { Document, Types } from 'mongoose';
export type ActivityDocument = Activity & Document;
export declare class Activity {
    userId: string;
    date: Date;
    category: string;
    subCategory: string;
    value: number;
    carbonEmitted: number;
}
export declare const ActivitySchema: import("mongoose").Schema<Activity, import("mongoose").Model<Activity, any, any, any, (Document<unknown, any, Activity, any, import("mongoose").DefaultSchemaOptions> & Activity & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Activity, any, import("mongoose").DefaultSchemaOptions> & Activity & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, Activity>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Activity, Document<unknown, {}, Activity, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    userId?: import("mongoose").SchemaDefinitionProperty<string, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<Date, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    subCategory?: import("mongoose").SchemaDefinitionProperty<string, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    value?: import("mongoose").SchemaDefinitionProperty<number, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    carbonEmitted?: import("mongoose").SchemaDefinitionProperty<number, Activity, Document<unknown, {}, Activity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Activity & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Activity>;
