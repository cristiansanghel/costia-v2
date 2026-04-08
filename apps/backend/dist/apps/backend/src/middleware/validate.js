"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
const utils_1 = require("@costia/utils");
function validate(schema, target = 'body') {
    return (req, _res, next) => {
        const result = schema.safeParse(req[target]);
        if (!result.success) {
            next(new utils_1.AppError(400, 'VALIDATION_ERROR', result.error.issues[0]?.message ?? 'Date invalide'));
            return;
        }
        req[target] = result.data;
        next();
    };
}
//# sourceMappingURL=validate.js.map