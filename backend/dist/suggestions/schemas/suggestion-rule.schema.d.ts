import { Document } from 'mongoose';
export type SuggestionRuleDocument = SuggestionRule & Document;
export declare class SuggestionRule {
    isActive: boolean;
    targetCategory: string;
    condition: {
        metric: 'PERCENTAGE_OF_TOTAL' | 'ABSOLUTE_VALUE';
        operator: 'GREATER_THAN' | 'LESS_THAN';
        threshold: number;
    };
    content: {
        title: string;
        description: string;
        iconType: string;
        actionUrl: string;
    };
    estimatedImpact: number;
}
export declare const SuggestionRuleSchema: import("mongoose").Schema<SuggestionRule, import("mongoose").Model<SuggestionRule, any, any, any, (Document<unknown, any, SuggestionRule, any, import("mongoose").DefaultSchemaOptions> & SuggestionRule & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, SuggestionRule, any, import("mongoose").DefaultSchemaOptions> & SuggestionRule & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, SuggestionRule>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SuggestionRule, Document<unknown, {}, SuggestionRule, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, SuggestionRule, Document<unknown, {}, SuggestionRule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    targetCategory?: import("mongoose").SchemaDefinitionProperty<string, SuggestionRule, Document<unknown, {}, SuggestionRule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    condition?: import("mongoose").SchemaDefinitionProperty<{
        metric: "PERCENTAGE_OF_TOTAL" | "ABSOLUTE_VALUE";
        operator: "GREATER_THAN" | "LESS_THAN";
        threshold: number;
    }, SuggestionRule, Document<unknown, {}, SuggestionRule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    content?: import("mongoose").SchemaDefinitionProperty<{
        title: string;
        description: string;
        iconType: string;
        actionUrl: string;
    }, SuggestionRule, Document<unknown, {}, SuggestionRule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    estimatedImpact?: import("mongoose").SchemaDefinitionProperty<number, SuggestionRule, Document<unknown, {}, SuggestionRule, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SuggestionRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, SuggestionRule>;
